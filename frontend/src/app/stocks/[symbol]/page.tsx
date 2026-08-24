import React from "react";
import StockDetailsClient from "@/components/StockDetailsClient";

interface PageProps {
  params: Promise<{ symbol: string }>;
}

export default async function StockPage({ params }: PageProps) {
  const resolvedParams = await params;
  const symbol = resolvedParams.symbol.toUpperCase();

  return <StockDetailsClient symbol={symbol} />;
}
