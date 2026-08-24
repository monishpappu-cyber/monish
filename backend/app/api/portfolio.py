import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database.connection import get_db
from ..database.models import User, Portfolio, Holding, Transaction
from ..schemas.trade import OrderRequest, OrderResponse, PortfolioResponse, HoldingResponse
from ..utils.security import get_current_user

router = APIRouter(prefix="/api/portfolio", tags=["portfolio"])

@router.get("", response_model=PortfolioResponse)
def get_user_portfolio(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    portfolio = db.query(Portfolio).filter(Portfolio.user_id == current_user.id).first()
    if not portfolio:
        # Create portfolio if missing
        portfolio = Portfolio(user_id=current_user.id, cash_balance=1000000.0)
        db.add(portfolio)
        db.commit()
        db.refresh(portfolio)

    holdings_list = []
    current_value = 0.0
    
    # We map current prices from MOCK_STOCK_PROFILES or fallback random price generator
    from .stocks import MOCK_STOCK_PROFILES
    
    for h in portfolio.holdings:
        curr_price = MOCK_STOCK_PROFILES[h.symbol]["price"] if h.symbol in MOCK_STOCK_PROFILES else h.avg_buy_price
        val = h.qty * curr_price
        current_value += val
        holdings_list.append(
            HoldingResponse(
                symbol=h.symbol,
                qty=h.qty,
                avg_buy_price=h.avg_buy_price
            )
        )

    return PortfolioResponse(
        cash_balance=portfolio.cash_balance,
        holdings=holdings_list,
        current_value=current_value,
        total_valuation=portfolio.cash_balance + current_value
    )

@router.post("/buy", response_model=OrderResponse)
def buy_order(order: OrderRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    portfolio = db.query(Portfolio).filter(Portfolio.user_id == current_user.id).first()
    if not portfolio:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Portfolio not found")

    total_cost = order.qty * order.price
    if portfolio.cash_balance < total_cost:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Insufficient funds. Required: {total_cost}, Available: {portfolio.cash_balance}"
        )

    # Deduct cash
    portfolio.cash_balance -= total_cost

    # Update holdings
    holding = db.query(Holding).filter(
        Holding.portfolio_id == portfolio.id,
        Holding.symbol == order.symbol.upper()
    ).first()

    if holding:
        new_qty = holding.qty + order.qty
        new_avg = (holding.qty * holding.avg_buy_price + total_cost) / new_qty
        holding.qty = new_qty
        holding.avg_buy_price = round(new_avg, 2)
    else:
        new_holding = Holding(
            portfolio_id=portfolio.id,
            symbol=order.symbol.upper(),
            qty=order.qty,
            avg_buy_price=order.price
        )
        db.add(new_holding)

    # Log transaction
    tx_id = f"tx-{uuid.uuid4().hex[:8]}"
    transaction = Transaction(
        id=tx_id,
        portfolio_id=portfolio.id,
        symbol=order.symbol.upper(),
        qty=order.qty,
        price=order.price,
        transaction_type="BUY"
    )
    db.add(transaction)
    db.commit()
    db.refresh(transaction)

    return transaction

@router.post("/sell", response_model=OrderResponse)
def sell_order(order: OrderRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    portfolio = db.query(Portfolio).filter(Portfolio.user_id == current_user.id).first()
    if not portfolio:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Portfolio not found")

    # Retrieve holdings
    holding = db.query(Holding).filter(
        Holding.portfolio_id == portfolio.id,
        Holding.symbol == order.symbol.upper()
    ).first()

    if not holding or holding.qty < order.qty:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Insufficient shares. Owned: {holding.qty if holding else 0}, Requested: {order.qty}"
        )

    # Credit cash
    total_credit = order.qty * order.price
    portfolio.cash_balance += total_credit

    # Update holdings
    if holding.qty == order.qty:
        db.delete(holding)
    else:
        holding.qty -= order.qty

    # Log transaction
    tx_id = f"tx-{uuid.uuid4().hex[:8]}"
    transaction = Transaction(
        id=tx_id,
        portfolio_id=portfolio.id,
        symbol=order.symbol.upper(),
        qty=order.qty,
        price=order.price,
        transaction_type="SELL"
    )
    db.add(transaction)
    db.commit()
    db.refresh(transaction)

    return transaction

@router.get("/transactions")
def get_user_transactions(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    portfolio = db.query(Portfolio).filter(Portfolio.user_id == current_user.id).first()
    if not portfolio:
        return []
    
    # Return sorted transactions list
    transactions = db.query(Transaction).filter(
        Transaction.portfolio_id == portfolio.id
    ).order_by(Transaction.timestamp.desc()).all()
    
    return [
        {
            "id": t.id,
            "symbol": t.symbol,
            "qty": t.qty,
            "price": t.price,
            "type": t.transaction_type,
            "timestamp": t.timestamp.strftime("%Y-%m-%d %H:%M")
        }
        for t in transactions
    ]
