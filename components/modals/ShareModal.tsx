'use client';

// import { X, Link2, Mail, MessageSquareText, Facebook, Twitter, SquareTerminal, Image as ImageIcon, CircleCheck } from 'lucide-react';
import { X, Link2, Mail, MessageSquareText, SquareTerminal, Image as ImageIcon, CircleCheck } from 'lucide-react';
// import { useShareModalContext } from '../../context/ShareModalContext';
// import { ToastContainer, toast } from 'react-toastify';
import { ToastContainer, toast, Zoom } from 'react-toastify';
import { useShareModal } from '../../store/global/useShareModalStore';
import { BASE_URL } from '@/lib/config';

interface ShareModalProps {
  // isOpen: boolean;
  // onClose: () => void;
  productImage: string;
  productTitle: string;
  // productSubtitle: string; 
  url: string;
}

type ShareActionType = 'copyLink' | 'email' | 'messages' | 'whatsApp' | 'faceBook' | 'twitter' | 'embedCode' | 'saveImage';

export default function ShareModal({ productImage, productTitle, url }: ShareModalProps) {
  // const  { isShareModalOpen, , closeShareModal } = useShareModalContext()

  const isShareModalOpen = useShareModal((state) => state.isShareModalOpen);
  const closeShareModal = useShareModal((state) => state.closeShareModal)

//   const notifyCopyLinkStyling = {
//   position: "bottom-center" as const, // Airbnb centers it over the modal
//   autoClose: 3000,
//   hideProgressBar: true, // Crucial for that clean look
//   closeOnClick: true,
//   pauseOnHover: false,
//   draggable: false,
//   theme: "light",
//   transition: Zoom,
//   // We omit 'progress' entirely to avoid your TypeScript error!
//   icon: <CircleCheck size={18} className="text-green-600" />,
//   className: "rounded-xl shadow-lg border border-neutral-100 font-medium text-sm", 
// };

  const notifyCopyLinkStyling = {
    icon: <CircleCheck size={18} className="text-green-600" />,
    transition: Zoom,
    className: "px-4 py-0 min-h-0 shadow-none border-none bg-transparent",
    bodyClassName: "p-0 m-0 flex items-center gap-2",
  };

  const notifyCopyLink = () => toast("Link Copied", notifyCopyLinkStyling);

  if (!isShareModalOpen) return null;

  const shareOptions = [
    // { icon: <Link2 size={20} />, label: "Copy Link", action: () => navigator.clipboard.writeText(url) },
    { icon: <Link2 size={20} />, label: "Copy Link", action: "copyLink" },
    { icon: <Mail size={20} />, label: "Email", action: "email"},
    { icon: <MessageSquareText size={20} className="text-[#34A853]" />, label: "Messages", action: "messages" },
    { icon: <WhatsAppIcon />, label: "WhatsApp", action: "whatsApp" },
    // { icon: <Facebook size={20} className="text-[#1877F2]" />, label: "Facebook", action: "faceBook"},
    { icon: <TwitterIcon />, label: "Twitter", action: "twitter" },
    { icon: <SquareTerminal size={20} />, label: "Embed", action: "embedCode" },
    { icon: <ImageIcon size={20} />, label: "Save Image", action: "saveImage"},
  ];

  const handleShareAction = async (action: ShareActionType) => {
    const shareText = `Check this out on Creatorum: ${productTitle}`;
    // const shareUrl = url;
    // const baseUrl = import.meta.env.VITE_BASE_URL || window.location.origin;
    const baseUrl = BASE_URL;
    const shareUrl = `${baseUrl}${window.location.pathname}`;
    switch(action){
      case 'copyLink' :
        // await navigator.clipboard.writeText(url);
        await navigator.clipboard.writeText(shareUrl);
        notifyCopyLink();
        break;
        case 'email' :
          window.location.href = `mailto:?subject=${encodeURIComponent(productTitle)}&body=${encodeURIComponent(shareText + "\n\n" + shareUrl)}`;
          break;
          case "messages":
            window.location.href = `sms:?&body=${encodeURIComponent(shareText + " " + shareUrl)}`;
            break;
            case 'whatsApp':
              window.open(`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`, '_blank');
              break;
              case 'faceBook':
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
                break;
                case 'twitter':
                  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
                  break;
                  case 'embedCode':
                    const iframe = `<iframe src="${shareUrl}" width="100%" height="500px"></iframe>`;
                    await navigator.clipboard.writeText(iframe);
                    break;
                    case 'saveImage':
                      // triggers a browser download for the productImage
                      const link = document.createElement('a');
                      link.href = productImage;
                      link.download = `${productTitle.replace(/\s+/g, '-').toLowerCase()}-share.jpg`;
                      link.click();
                      break;
                      default:
                      console.warn("Action not handled:", action);



    }
  }

  return (
    <>
    {/* Full-screen dimmer overlay (the Background) */}
     <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 transition-opacity duration-300 min-h-screen"
      // onClick={onClose} 
    >
      
      {/* The White Modal Card */}
      <div 
        className="relative w-full max-w-xl animate-fade-in-scale scale-100 rounded-3xl bg-white p-6 shadow-2xl transition-transform"
        onClick={(e) => e.stopPropagation()} // stop click from closing the modal
      >
        
        {/* Header Section */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
            Share this product
          </h2>
          <button 
            // onClick={onClose}
            onClick={closeShareModal}
            className="rounded-full p-2 text-neutral-600 hover:bg-neutral-100 transition cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Product Card Preview */}
        <div className="mb-8 flex items-center gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg">
            {productImage ? (
              <img src={productImage} alt={productTitle} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-neutral-400">
                <ImageIcon size={30} />
              </div>
            )}
          </div>
          <div>
            <h3 className="font-medium text-neutral-900 line-clamp-1">{productTitle}</h3>
            {/* <p className="text-sm text-neutral-600 line-clamp-1">{productSubtitle}</p> */}
          </div>
        </div>

        {/* Social Options Grid */}
        <div className="grid grid-cols-2 gap-4">
          {shareOptions.map((option, index) => (
            <button 
              key={index} 
              // onClick={() => handleShareAction(option.action)}
              onClick={() => handleShareAction(option.action as ShareActionType)}
              className="group flex items-center gap-4 rounded-xl border border-neutral-200 px-5 py-4 text-left hover:border-black hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              <div className="flex h-10 w-7 flex-shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 group-hover:border-black transition-colors">
                {option.icon}
              </div>
              <span className="font-medium text-neutral-800">{option.label}</span>
            </button>
          ))}
        </div>

        <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar
        closeButton={false}
        style={{ 
          width: "fit-content", 
          transform: "translateX(-50%)",
          left: "50%",
          bottom: "2rem",
        }}
        toastClassName={() => 
          "relative flex p-3 rounded-full bg-white shadow-xl border border-neutral-100 items-center justify-center m-auto"
        }
    />
      </div>
      {/* <ToastContainer
        position="bottom-center" // Centers the toast horizontally
        autoClose={2000}
        hideProgressBar
        closeButton={false}
        // This 'style' prop is the key to removing the 320px corner restraint
        style={{ 
          width: "fit-content", 
          transform: "translateX(-50%)", // Perfect centering
          left: "50%",
          bottom: "2rem" // Adjust this to float it above your modal buttons
        }}
        toastClassName={() => 
          // "relative flex p-3 rounded-full bg-white shadow-xl border border-neutral-100 items-center justify-center m-auto"
          "absolute flex p-3 rounded-full bg-white shadow-xl border border-neutral-100 items-center justify-center m-auto"
        }
    /> */}
    </div>
  </>
  );
};

const WhatsAppIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#25D366]">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.414 0 .018 5.396.015 12.032c0 2.12.553 4.189 1.605 6.01L0 24l6.11-.16a11.816 11.816 0 0 0 5.94 1.586h.005c6.636 0 12.032-5.396 12.035-12.032a11.8 11.8 0 0 0-3.415-8.416Z" fill="currentColor"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#000000]">
    <path d="M13.6823 10.6142L22.2134 0H20.1917L12.7836 8.76106L6.86693 0H0L8.94632 13.1996L0 23.7087H2.02194L9.84411 14.4828L16.1331 23.7087H23L13.6823 10.6142ZM10.8702 13.273L9.96388 11.9566L2.74836 1.51523H5.85338L11.6766 9.97022L12.5829 11.2866L20.1926 22.3371H17.0876L10.8702 13.273Z" fill="currentColor"/>
  </svg>
);