"use client";

import MdiIcon from "@mdi/react";
import {
  mdiHeart,
  mdiHeartOutline,
  mdiThumbUpOutline,
  mdiThumbDownOutline,
  mdiDeleteOutline,
  mdiMessageTextOutline,
  mdiSend,
  mdiLogoutVariant,
  mdiAccount,
  mdiLock,
  mdiPlus,
  mdiClose,
  mdiDotsVertical,
  mdiWeatherNight,
  mdiWhiteBalanceSunny,
  mdiLogin,
} from "@mdi/js";

interface IconProps {
  size?: number;
  className?: string;
}

export function HeartFilled({ size = 0.8, className }: IconProps) {
  return (
    <MdiIcon
      path={mdiHeart}
      size={size}
      className={className + " text-red-500"}
    />
  );
}

export function HeartOutline({ size = 0.8, className }: IconProps) {
  return <MdiIcon path={mdiHeartOutline} size={size} className={className} />;
}

export function ThumbUpIcon({ size = 0.8, className }: IconProps) {
  return <MdiIcon path={mdiThumbUpOutline} size={size} className={className} />;
}

export function ThumbDownIcon({ size = 0.8, className }: IconProps) {
  return (
    <MdiIcon path={mdiThumbDownOutline} size={size} className={className} />
  );
}

export function TrashIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiDeleteOutline} size={size} className={className} />;
}

export function MessageTextIcon({ size = 0.9, className }: IconProps) {
  return (
    <MdiIcon path={mdiMessageTextOutline} size={size} className={className} />
  );
}

export function SendIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiSend} size={size} className={className} />;
}

export function LogoutIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiLogoutVariant} size={size} className={className} />;
}

export function UserIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiAccount} size={size} className={className} />;
}

export function LockIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiLock} size={size} className={className} />;
}

export function PlusIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiPlus} size={size} className={className} />;
}

export function CloseIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiClose} size={size} className={className} />;
}

export function MenuIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiDotsVertical} size={size} className={className} />;
}

export function DarkModeIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiWeatherNight} size={size} className={className} />;
}

export function LightModeIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiWhiteBalanceSunny} size={size} className={className} />;
}

export function LoginIcon({ size = 0.9, className }: IconProps) {
  return <MdiIcon path={mdiLogin} size={size} className={className} />;
}
