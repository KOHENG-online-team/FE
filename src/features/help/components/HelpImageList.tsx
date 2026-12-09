import type { HelpImage } from "../api";
import { useHelpAttachmentUrl } from "../hooks/useHelpAttachmentUrl";

function HelpAttachmentImage({ id }: { id: string }) {
  const url = useHelpAttachmentUrl(id);
  return (
    <div className="size-35 shrink-0 rounded-xl overflow-hidden bg-gray-20">
      {url && <img src={url} alt="" className="size-full object-cover" />}
    </div>
  );
}

// 화면 끝까지 넘겨 보도록 부모 좌우 여백(px-4)을 넘어서 그림
// TODO: 사진 크게 보기 디자인이 나오면 눌렀을 때 연결
function HelpImageList({ images }: { images: HelpImage[] }) {
  if (images.length === 0) return null;
  return (
    <div className="flex gap-2 -mx-4 px-4 overflow-x-auto scrollbar-hide">
      {images.map((image) => (
        <HelpAttachmentImage key={image.id} id={image.id} />
      ))}
    </div>
  );
}

export default HelpImageList;
