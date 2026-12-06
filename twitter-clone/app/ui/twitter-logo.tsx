import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { lusitana } from "@/app/ui/fonts";

export default function TwitterLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      <ChatBubbleLeftRightIcon className="h-12 w-12 rotate-[15deg]" />
      <p className="px-4 text-[30px] tracking-[4px]">tweetly</p>
    </div>
  );
}
