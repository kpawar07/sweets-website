import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { MithaiImage } from '@/components/common/MithaiImage';
import type { EnquiryType, ShowcaseItem } from '@/types';

interface ProductDetailModalProps {
  item: ShowcaseItem | null;
  onClose: () => void;
  onEnquire: (type: EnquiryType) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  item,
  onClose,
  onEnquire,
}) => {
  if (!item) {
    return (
      <Modal isOpen={false} onClose={onClose}>
        <span />
      </Modal>
    );
  }

  return (
    <Modal isOpen={Boolean(item)} onClose={onClose} title={item.name} maxWidthClass="max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden bg-[#FFF1DC]/60 border border-[#EDE2D2]">
          <MithaiImage
            src={item.image}
            alt={item.imageAlt}
            fallbackLabel={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B2332] font-medium">
            {item.collectionLabel}
          </p>
          <h3 className="font-serif text-3xl font-semibold text-[#382820] leading-tight">
            {item.name}
          </h3>
          <p className="text-sm text-[#78675B] leading-relaxed">{item.details}</p>

          <div className="p-4 rounded-xl bg-[#FFF1DC]/55 border border-[#EDE2D2] space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#8B2332] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#C49A45]" />
              Tasting Notes
            </p>
            <p className="text-sm text-[#382820]">{item.flavourProfile}</p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#78675B] font-medium mb-2">
              Ideal Occasions
            </p>
            <div className="flex flex-wrap gap-2">
              {item.occasions.map((occ) => (
                <span
                  key={occ}
                  className="px-3 py-1 rounded-full bg-[#FFFCF6] border border-[#E7C98B] text-xs text-[#382820]"
                >
                  {occ}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(item.collection === 'gifting' ? 'Festive Gifting' : 'Product Enquiry');
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium tracking-wide hover:bg-[#6E1B27] transition-colors cursor-pointer"
            >
              <span>Enquire About This Sweet</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E7C98B]" />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
