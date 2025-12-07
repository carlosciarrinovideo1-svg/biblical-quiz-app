import { Share2, Facebook, Twitter, MessageCircle, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

interface ShareButtonProps {
  score?: number;
  total?: number;
  category?: string;
}

const ShareButton = ({ score, total, category }: ShareButtonProps) => {
  const { t } = useTranslation();

  const getMessage = () => {
    if (score !== undefined && total !== undefined) {
      const percentage = Math.round((score / total) * 100);
      return t("share.scoreMessage", {
        score,
        total,
        percentage,
        defaultValue: `Ho ottenuto ${score}/${total} (${percentage}%) nel Quiz Biblico! 📖✨`,
      });
    }
    return t("share.defaultMessage", {
      defaultValue: "Prova il Quiz Biblico e metti alla prova la tua conoscenza della Bibbia! 📖",
    });
  };

  const shareUrl = window.location.origin;
  const message = getMessage();

  const shareToFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const shareToTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(shareUrl)}`,
      "_blank"
    );
  };

  const shareToWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message + " " + shareUrl)}`,
      "_blank"
    );
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success(t("share.linkCopied", { defaultValue: "Link copiato!" }));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full">
          <Share2 className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={shareToFacebook} className="gap-2 cursor-pointer">
          <Facebook className="h-4 w-4 text-blue-600" />
          Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToTwitter} className="gap-2 cursor-pointer">
          <Twitter className="h-4 w-4 text-sky-500" />
          Twitter / X
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToWhatsApp} className="gap-2 cursor-pointer">
          <MessageCircle className="h-4 w-4 text-green-500" />
          WhatsApp
        </DropdownMenuItem>
        <DropdownMenuItem onClick={copyLink} className="gap-2 cursor-pointer">
          <Link2 className="h-4 w-4" />
          {t("share.copyLink", { defaultValue: "Copia Link" })}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ShareButton;
