import type { ComponentType, SVGProps } from "react";
import CircleCloseXS from "../../assets/icons/xs/circle-close.svg?react";
import ChevronRightXS from "../../assets/icons/xs/chevron-right.svg?react";
import CommentXS from "../../assets/icons/xs/comment.svg?react";
import HeartXS from "../../assets/icons/xs/heart.svg?react";
import CheckM from "../../assets/icons/m/check.svg?react";
import UserM from "../../assets/icons/m/user.svg?react";
import SendM from "../../assets/icons/m/send.svg?react";
import PlusM from "../../assets/icons/m/plus.svg?react";
import MoreM from "../../assets/icons/m/more.svg?react";
import ThumbM from "../../assets/icons/m/thumb.svg?react";
import MypageL from "../../assets/icons/l/mypage.svg?react";
import MoreL from "../../assets/icons/l/more.svg?react";
import BellL from "../../assets/icons/l/bell.svg?react";

type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>;

// Figma에 정의된 size·name 조합만 둔다. 없는 조합은 임의로 늘리지 말고 디자이너에게 요청
const ICONS = {
  XS: {
    circleClose: CircleCloseXS,
    chevronRight: ChevronRightXS,
    comment: CommentXS,
    heart: HeartXS,
  },
  M: {
    check: CheckM,
    user: UserM,
    send: SendM,
    plus: PlusM,
    more: MoreM,
    thumb: ThumbM,
  },
  L: {
    mypage: MypageL,
    more: MoreL,
    bell: BellL,
  },
} satisfies Record<string, Record<string, SvgComponent>>;

type IconSize = keyof typeof ICONS;

// 안전박스 크기: XS 20px, M 24px, L 40px (rem 기준이라 화면 폭에 따라 같이 변함)
const SIZE_CLASSES: Record<IconSize, string> = {
  XS: "size-5",
  M: "size-6",
  L: "size-10",
};

type IconVariant = {
  [S in IconSize]: { size: S; name: keyof (typeof ICONS)[S] };
}[IconSize];

type IconProps = IconVariant & {
  className?: string;
  label?: string;
};

function Icon({ size, name, className = "", label }: IconProps) {
  const Svg = (ICONS[size] as Record<string, SvgComponent>)[name];
  const a11yProps = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true };

  return <Svg className={`shrink-0 ${SIZE_CLASSES[size]} ${className}`} {...a11yProps} />;
}

export default Icon;
