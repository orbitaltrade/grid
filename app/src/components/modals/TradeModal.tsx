import { useState } from 'react';
import { usePortlStore } from '@/store/usePortlStore';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ExternalLink, ArrowUpRight, ArrowDownRight, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function TradeModal() {
  const { tradeModalOpen, tradeModalTicker, closeTradeModal } = usePortlStore();
  const [quantity, setQuantity] = useState('100');
  const [orderType, setOrderType] = useState('market');

  const handleTrade = (_side: 'buy' | 'sell') => {
    // Build broker URL (using TradingView as example)
    const brokerUrl = `https://www.tradingview.com/chart/?symbol=${tradeModalTicker}`;
    window.open(brokerUrl, '_blank');
    closeTradeModal();
  };

  return (
    <Dialog open={tradeModalOpen} onOpenChange={closeTradeModal}>
      <DialogContent className="bg-obsidian-light border-cyan/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-text-primary">
            <span className="text-cyan">TRADE</span>
            <span className="font-mono">{tradeModalTicker}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-text-secondary text-xs uppercase tracking-wider">
              Quantity
            </Label>
            <Input
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="bg-obsidian border-cyan/20 text-text-primary font-mono focus:border-cyan/40"
              min="1"
            />
          </div>

          {/* Order Type */}
          <div className="space-y-2">
            <Label htmlFor="orderType" className="text-text-secondary text-xs uppercase tracking-wider">
              Order Type
            </Label>
            <Select value={orderType} onValueChange={setOrderType}>
              <SelectTrigger className="bg-obsidian border-cyan/20 text-text-primary focus:ring-cyan/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-obsidian-light border-cyan/20">
                <SelectItem value="market" className="text-text-primary hover:bg-cyan/10 focus:bg-cyan/10">
                  Market Order
                </SelectItem>
                <SelectItem value="limit" className="text-text-primary hover:bg-cyan/10 focus:bg-cyan/10">
                  Limit Order
                </SelectItem>
                <SelectItem value="stop" className="text-text-primary hover:bg-cyan/10 focus:bg-cyan/10">
                  Stop Order
                </SelectItem>
                <SelectItem value="stop-limit" className="text-text-primary hover:bg-cyan/10 focus:bg-cyan/10">
                  Stop-Limit Order
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              onClick={() => handleTrade('buy')}
              className="h-12 bg-cyan/20 text-cyan border border-cyan/30 hover:bg-cyan/30 hover:border-cyan/50"
            >
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Buy / Long
            </Button>
            <Button
              onClick={() => handleTrade('sell')}
              className="h-12 bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 hover:border-red-500/50"
            >
              <ArrowDownRight className="w-4 h-4 mr-2" />
              Sell / Short
            </Button>
          </div>

          {/* Info Alert */}
          <Alert className="bg-cyan/5 border-cyan/20">
            <AlertCircle className="w-4 h-4 text-cyan" />
            <AlertDescription className="text-text-secondary text-xs">
              This will open your broker in a new tab. Make sure you are logged in to execute the trade.
            </AlertDescription>
          </Alert>

          {/* Direct Link */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.open(`https://www.tradingview.com/chart/?symbol=${tradeModalTicker}`, '_blank')}
            className="w-full text-text-secondary hover:text-cyan hover:bg-cyan/10"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-2" />
            Open in TradingView
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
