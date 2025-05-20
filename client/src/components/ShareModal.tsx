import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Copy, X, Twitter, Facebook, Linkedin } from "lucide-react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareUrl: string;
  themeName: string;
}

const ShareModal = ({ isOpen, onClose, shareUrl, themeName }: ShareModalProps) => {
  const { toast } = useToast();

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied!",
        description: "The theme link has been copied to your clipboard."
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive"
      });
    }
  };

  const shareTwitter = () => {
    const text = `Check out this amazing "${themeName}" VS Code theme I found!`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const shareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const shareLinkedIn = () => {
    const title = `${themeName} - VS Code Theme`;
    const summary = `Check out this amazing VS Code theme inspired by ${themeName}!`;
    const url = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(summary)}`;
    window.open(url, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Theme</DialogTitle>
          <DialogDescription>
            Share this link with others to show them this theme
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex items-center space-x-2 mt-2">
          <div className="grid flex-1 gap-2">
            <Input
              value={shareUrl}
              readOnly
              className="w-full"
            />
          </div>
          <Button 
            size="sm" 
            className="px-3"
            onClick={copyShareLink}
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex justify-center space-x-4 mt-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex items-center" 
            onClick={shareTwitter}
          >
            <Twitter className="h-4 w-4 mr-2 text-blue-400" />
            <span>Twitter</span>
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="flex items-center" 
            onClick={shareFacebook}
          >
            <Facebook className="h-4 w-4 mr-2 text-blue-600" />
            <span>Facebook</span>
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="flex items-center" 
            onClick={shareLinkedIn}
          >
            <Linkedin className="h-4 w-4 mr-2 text-blue-700" />
            <span>LinkedIn</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareModal;
