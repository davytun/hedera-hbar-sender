import { TransferForm } from "@/components/TransferForm";
import { Shield, Zap, Globe } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Animated background gradient */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
              <Zap className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            Hedera HBAR Transfer
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Fast, secure, and efficient cryptocurrency transfers on the Hedera network
          </p>
        </header>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-border">
            <Shield className="w-10 h-10 text-primary mb-3" />
            <h3 className="font-semibold text-lg mb-2">Secure</h3>
            <p className="text-sm text-muted-foreground">
              Enterprise-grade security with Hedera's aBFT consensus
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-border">
            <Zap className="w-10 h-10 text-accent mb-3" />
            <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
            <p className="text-sm text-muted-foreground">
              Transactions finalized in 3-5 seconds with low fees
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-border">
            <Globe className="w-10 h-10 text-primary-glow mb-3" />
            <h3 className="font-semibold text-lg mb-2">Global Network</h3>
            <p className="text-sm text-muted-foreground">
              Connect to testnet or mainnet anywhere in the world
            </p>
          </div>
        </div>

        {/* Transfer Form */}
        <TransferForm />

        {/* Footer Info */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p className="mb-2">
            Built with the official{" "}
            <a
              href="https://docs.hedera.com/hedera/sdks-and-apis/sdks"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-glow underline"
            >
              Hedera JavaScript SDK
            </a>
          </p>
          <p className="text-xs">
            Always verify transaction details before confirming. Keep your private keys secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
