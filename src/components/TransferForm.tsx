import { useState } from "react";
import { Client, TransferTransaction, AccountId, PrivateKey, Hbar } from "@hashgraph/sdk";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, CheckCircle2, XCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type NetworkType = "testnet" | "mainnet";

interface FormData {
  senderAccountId: string;
  receiverAccountId: string;
  amount: string;
  privateKey: string;
  network: NetworkType;
}

export const TransferForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    senderAccountId: "",
    receiverAccountId: "",
    amount: "",
    privateKey: "",
    network: "testnet",
  });
  const [loading, setLoading] = useState(false);
  const [transactionStatus, setTransactionStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
    transactionId?: string;
  }>({ type: null, message: "" });

  const validateAccountId = (accountId: string): boolean => {
    const regex = /^\d+\.\d+\.\d+$/;
    return regex.test(accountId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTransactionStatus({ type: null, message: "" });

    // Validation
    if (!validateAccountId(formData.senderAccountId)) {
      setTransactionStatus({
        type: "error",
        message: "Invalid sender account ID. Format should be: 0.0.xxxxx",
      });
      return;
    }

    if (!validateAccountId(formData.receiverAccountId)) {
      setTransactionStatus({
        type: "error",
        message: "Invalid receiver account ID. Format should be: 0.0.xxxxx",
      });
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      setTransactionStatus({
        type: "error",
        message: "Amount must be a positive number",
      });
      return;
    }

    if (!formData.privateKey || formData.privateKey.length < 64) {
      setTransactionStatus({
        type: "error",
        message: "Invalid private key",
      });
      return;
    }

    setLoading(true);

    try {
      // Initialize client
      const client =
        formData.network === "testnet"
          ? Client.forTestnet()
          : Client.forMainnet();

      // Set operator
      const privateKey = PrivateKey.fromStringECDSA(formData.privateKey);
      const senderAccountId = AccountId.fromString(formData.senderAccountId);
      client.setOperator(senderAccountId, privateKey);

      // Create transfer transaction
      const transaction = new TransferTransaction()
        .addHbarTransfer(formData.senderAccountId, new Hbar(-amount))
        .addHbarTransfer(formData.receiverAccountId, new Hbar(amount))
        .setTransactionMemo("HBAR Transfer via Web App");

      // Execute transaction
      const txResponse = await transaction.execute(client);
      const receipt = await txResponse.getReceipt(client);

      client.close();

      setTransactionStatus({
        type: "success",
        message: `Transaction successful! Status: ${receipt.status.toString()}`,
        transactionId: txResponse.transactionId.toString(),
      });

      toast({
        title: "Transfer Successful",
        description: `${amount} HBAR transferred successfully`,
      });

      // Clear form
      setFormData({
        ...formData,
        amount: "",
        privateKey: "",
      });
    } catch (error: any) {
      console.error("Transaction failed:", error);
      setTransactionStatus({
        type: "error",
        message: error.message || "Transaction failed. Please check your inputs and try again.",
      });

      toast({
        title: "Transfer Failed",
        description: error.message || "An error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto backdrop-blur-sm bg-card/50 border-primary/20 shadow-2xl">
      <CardHeader className="space-y-1 pb-6">
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
          HBAR Transfer
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Send HBAR securely on the Hedera network
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="network">Network</Label>
            <Select
              value={formData.network}
              onValueChange={(value: NetworkType) =>
                setFormData({ ...formData, network: value })
              }
            >
              <SelectTrigger id="network" className="bg-muted/50 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="testnet">Testnet</SelectItem>
                <SelectItem value="mainnet">Mainnet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="senderAccountId">Sender Account ID</Label>
            <Input
              id="senderAccountId"
              placeholder="0.0.xxxxx"
              value={formData.senderAccountId}
              onChange={(e) =>
                setFormData({ ...formData, senderAccountId: e.target.value })
              }
              className="bg-muted/50 border-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="receiverAccountId">Receiver Account ID</Label>
            <Input
              id="receiverAccountId"
              placeholder="0.0.xxxxx"
              value={formData.receiverAccountId}
              onChange={(e) =>
                setFormData({ ...formData, receiverAccountId: e.target.value })
              }
              className="bg-muted/50 border-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount (HBAR)</Label>
            <Input
              id="amount"
              type="number"
              step="0.00000001"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              className="bg-muted/50 border-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="privateKey">Private Key (ECDSA)</Label>
            <Input
              id="privateKey"
              type="password"
              placeholder="Your private key"
              value={formData.privateKey}
              onChange={(e) =>
                setFormData({ ...formData, privateKey: e.target.value })
              }
              className="bg-muted/50 border-border font-mono"
              required
            />
            <p className="text-xs text-muted-foreground">
              Your private key is never stored and only used for this transaction
            </p>
          </div>

          {transactionStatus.type && (
            <Alert
              className={
                transactionStatus.type === "success"
                  ? "border-green-500/50 bg-green-500/10"
                  : "border-destructive/50 bg-destructive/10"
              }
            >
              {transactionStatus.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <XCircle className="h-4 w-4 text-destructive" />
              )}
              <AlertDescription className="ml-2">
                {transactionStatus.message}
                {transactionStatus.transactionId && (
                  <p className="mt-2 text-xs font-mono">
                    Transaction ID: {transactionStatus.transactionId}
                  </p>
                )}
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-glow text-lg py-6"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing Transaction...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Send HBAR
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
