import { Button } from "@/components/ui/button";
import { UserRound } from "lucide-react";
import { Avatar } from "./ui/avatar";

const Message = () => {
  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* MIDDLE PANEL: Conversation List */}
      <aside className="w-87.5 h-full glass-panel flex flex-col z-40 border-r border-white/10">
        <div className="p-lg flex-1 overflow-y-auto custom-scrollbar px-sm space-y-xs">
          {/* Active Conversation */}
          <div className="p-md bg-primary/5 rounded-xl border-l-4 border-primary cursor-pointer transition-all">
            <div className="flex items-center gap-md">
              <div className="relative">
                <Avatar className="h-14 w-14 border-0!">
                 
                    <div className="bg-[#f5f5f5] border-0 rounded-full w-full h-full flex items-center justify-center">
                      <UserRound />
                    </div>
                  
                </Avatar>
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full active-user-indicator"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-base">
                  <span className="font-title-md text-title-md truncate">
                    Sarah Jenkins
                  </span>
                  <span className="font-label-md text-label-md text-primary">
                    Just now
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  That sounds like a great plan for the kickoff!
                </p>
              </div>
            </div>
          </div>
          {/* <!-- Other Conversations --> */}
          <div className="p-md hover:bg-surface-container-high rounded-xl cursor-pointer transition-all">
            <div className="flex items-center gap-md">
              <div className="relative">
                <img
                  className="w-14 h-14 rounded-full object-cover"
                  data-alt="A portrait of a male executive in his late 30s with short cropped hair and a neatly groomed beard. He is wearing a grey tailored suit and looking thoughtfully at the camera. The scene is lit with warm, ambient professional lighting in a luxury corporate lobby, emphasizing a sense of high-end business efficiency and trust."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBWukUxOqL5pY187AQmtoISkFU4uzhsvFrU2jFe5QxcJJasdX9tfak8Z6zKnYYDUa3lKS9OUU4ky1pSCFKv6EbRmuE9Rw7Y-9iiXJxFWdir5q2WhPWrBbdH5QeBykpmCgXLGLSkzutzo5alvf6EuaAm6BGwQlFucI1tP0B1MXryqdTuB3bWKsX2rnmm6_bwyFlVpmsJMwiTuCt8qC8ZW3nF-mqF1VogSfhgmWswgRs9E-CrqbqwKcugncGwxGL0yc6VaehBwSM"
                />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-outline rounded-full active-user-indicator"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-base">
                  <span className="font-title-md text-title-md truncate">
                    David Chen
                  </span>
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    2m ago
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-outline truncate">
                  Can you review the Q4 projections by EOD?
                </p>
              </div>
            </div>
          </div>
          <div className="p-md hover:bg-surface-container-high rounded-xl cursor-pointer transition-all">
            <div className="flex items-center gap-md">
              <div className="relative">
                <img
                  className="w-14 h-14 rounded-full object-cover"
                  data-alt="A portrait of an energetic creative director with stylish glasses and a vibrant mustard yellow turtleneck. They are laughing naturally in a brightly lit studio filled with creative inspiration and high-key lighting. The aesthetic is clean, modern, and perfectly aligned with a professional SaaS platform's energetic personality."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLMeFgXN8iWKJKyvBBQlzQjtaXbES6fymrQPiIXxSbmMjvYXsTVX15HtSCYSBdxqp3SNDOAyqDIifKNDFv25eP6uPlMdLXCT0dztRe08sgaaK-Bg4XgN4Qi6uKDiXmgtlZnzrMNQruV74x13ncr3ckYbgakI5T1umYhNznza-9OsnavDVZ_POKN7bL2uLrKuKWPJzm5Zxikyn3UYNUFhCRsSZ8lYXuc6TgQzVIZ92XmaahKFDecbkD52jq7-9FFPSSRsfMlaOL"
                />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-orange-400 rounded-full active-user-indicator"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-base">
                  <span className="font-title-md text-title-md truncate">
                    Morgan Wright
                  </span>
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    15m ago
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-outline truncate">
                  The design assets are uploaded to the cloud.
                </p>
              </div>
              <div className="bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                2
              </div>
            </div>
          </div>
          {/* <!-- More contacts to fill space --> */}
          <div className="p-md hover:bg-surface-container-high rounded-xl cursor-pointer transition-all">
            <div className="flex items-center gap-md">
              <div className="relative">
                <img
                  className="w-14 h-14 rounded-full object-cover"
                  data-alt="A professional headshot of a woman with curly dark hair and a professional navy blue dress. She is smiling confidently in front of a large glass window overlooking a metropolitan skyline at dusk. The lighting is rich with deep blues and soft golden highlights, creating a sophisticated and professional atmosphere."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQckTDa2UrCkgi9t6UFE6RX5t1YL2C-Xp-t8Eyfs8qPa1vpkqtW1h-vQ2qXvDqOJH4WMmRHJCNjJOtx6A30ZDMxDJxc3th4rpHPVSslZ0DNu-JzqB5FrI9Nb8iK3UX-RdclFXSVdnD2Yx5sNJ7fX2f1Vl67eYttOZ6ZLuYKwo9LoJ7PJhR7rvzd_nHZ4EHmPEv3aSg2lsToJt-6HzKU-YHBBELdc24SojCNcYjk7YwZSY3YkfadlHJxgjAJUved5UjQ0E51NLP"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-base">
                  <span className="font-title-md text-title-md truncate">
                    Elena Rodriguez
                  </span>
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    1h ago
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-outline truncate">
                  Great job on the presentation yesterday!
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
      {/* <!-- RIGHT PANEL: Active Chat Window --> */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* <!-- TOP APP BAR (Shared Component Contextualized) --> */}
        <header className="h-16 w-full sticky top-0 bg-surface/70 backdrop-blur-xl border-b border-white/20 shadow-sm flex justify-between items-center px-lg z-30">
          <div className="flex items-center gap-md">
            <div className="relative">
              <img
                className="w-10 h-10 rounded-full object-cover"
                data-alt="Close-up avatar of Sarah Jenkins, blond hair, smiling warmly, professional headshot, electric blue clothing, high-quality modern lighting."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHmF0JWsCpfabAOkwJlHhxjDeDj0P2R4Q5e1tVHtvPgJIl2kubw0Chlx_TFbZH2E6Kld-SlV5mflxMydoxTSUDNFdT-Biovn2IKWZvTg_5cgAt2Y7mpPwKP16SYHwPSuZgU6zS5cQ2zDZqCa1NAx8uWy4BbwycbhAawv8Y15CGqcF0RIXWJIHRUl7BpUyzGusXV2j-C1fx8Vn3Y67LYbMtJTlbSZGOwXdDFtHzu8j1vCUXvz8SHYJLBiDLs8dP9ZS2nyKm6M9I"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full active-user-indicator"></span>
            </div>
            <div>
              <h2 className="font-title-md text-title-md text-primary font-bold">
                Sarah Jenkins
              </h2>
              <p className="text-[10px] uppercase tracking-wider text-green-600 font-bold">
                Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-md text-on-surface-variant">
            <div className="p-sm hover:text-primary cursor-pointer transition-all">
              <span className="material-symbols-outlined">videocam</span>
            </div>
            <div className="p-sm hover:text-primary cursor-pointer transition-all">
              <span className="material-symbols-outlined">call</span>
            </div>
            <div className="p-sm hover:text-primary cursor-pointer transition-all">
              <span className="material-symbols-outlined">info</span>
            </div>
          </div>
        </header>
        {/* <!-- CHAT HISTORY --> */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-xl space-y-lg flex flex-col">
          <div className="flex justify-center my-md">
            <span className="bg-surface-container-high px-md py-base rounded-full font-label-md text-label-md text-outline">
              Today, October 24
            </span>
          </div>
          {/* <!-- Receiver Message --> */}
          <div className="flex items-end gap-sm max-w-[70%]">
            <img
              className="w-8 h-8 rounded-full"
              data-alt="Avatar of Sarah Jenkins, blonde, smiling."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcRAjTmABEKWw2a3WndCAWbnSQ4l0kYcGAyaMloP1sQZFIhgXQV3YeGAkCvTy_iayewR6dZ0oWhbwXvKt0WSJNHb5NfAuuHJXxlN4WXKrns3PU31n7cXU76jRXPBNzAjPfA4Zlc5E_XJxo7MMFniQ5vdq5pjhchA5IRvATpyTclcH-HV7hjZcBbVQfNc4MWvDSw5N44IxAsJoJD3qDtTxuM5c8wBIyl97n7N9qNQdukjUkngl7-afrjesEFhbM91c2TWqYVMIf"
            />
            <div className="space-y-xs">
              <div className="bg-white text-on-surface p-md rounded-2xl rounded-bl-none border border-surface-variant chat-shadow">
                <p className="font-body-md text-body-md">
                  Hey Alex! Have you had a chance to look at the new brand
                  guidelines for NexusChat?
                </p>
              </div>
              <span className="font-label-md text-label-md text-outline ml-base">
                10:42 AM
              </span>
            </div>
          </div>
          {/* <!-- Sender Message --> */}
          <div className="flex flex-col items-end gap-xs self-end max-w-[70%]">
            <div className="bg-primary-container text-white p-md rounded-2xl rounded-br-none chat-shadow">
              <p className="font-body-md text-body-md">
                Just finished reviewing them. I really like the kinetic glass
                aesthetic we're moving towards. It feels very responsive and
                high-end.
              </p>
            </div>
            <span className="font-label-md text-label-md text-outline mr-base">
              10:45 AM
            </span>
          </div>
          {/* <!-- Receiver Message Cluster --> */}
          <div className="flex items-end gap-sm max-w-[70%]">
            <img
              className="w-8 h-8 rounded-full"
              data-alt="Avatar of Sarah Jenkins, blonde, smiling."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuARoM15qzGpDSW4_eFqscxr_HWjtloBksmH6-NfFTK9npPnh3UbsiujMsfiHDcBp8pRoDterlNaYz3jjuBVQSWFkF9XFqQgcH3xZQPqHJYSVxEzZzRzWprhvk7D28SjlhL2pDUMSOUh740Xz6_LgBkbYOYskfyuGj6HvmWwzBVBq1B1QN1AbibzYKfHiLOnyUY1d8M2nJmRKs3dEwfuIbC-DnGkCXHC-cTw4H2AxMm3WYz-Eibz8omQELZrfYvHq-07tOPXUuRZ"
            />
            <div className="space-y-base">
              <div className="bg-white text-on-surface p-md rounded-2xl rounded-bl-none border border-surface-variant chat-shadow">
                <p className="font-body-md text-body-md">
                  Exactly! The dev team says the blur effects are optimized now.
                </p>
              </div>
              <div className="bg-white text-on-surface p-md rounded-2xl rounded-bl-none border border-surface-variant chat-shadow">
                <p className="font-body-md text-body-md">
                  That sounds like a great plan for the kickoff!
                </p>
              </div>
              <span className="font-label-md text-label-md text-outline ml-base">
                10:47 AM
              </span>
            </div>
          </div>
          {/* <!-- Sender Message with attachment --> */}
          <div className="flex flex-col items-end gap-xs self-end max-w-[70%]">
            <div className="bg-primary-container text-white p-md rounded-2xl rounded-br-none chat-shadow">
              <div className="flex items-center gap-md bg-white/10 p-sm rounded-lg mb-sm border border-white/20">
                <span className="material-symbols-outlined text-3xl">
                  description
                </span>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold truncate">
                    Project_Roadmap_V2.pdf
                  </p>
                  <p className="text-[10px] opacity-70">
                    2.4 MB • PDF Document
                  </p>
                </div>
                <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform">
                  download
                </span>
              </div>
              <p className="font-body-md text-body-md">
                Attached the latest roadmap for your reference. Let's sync at 2
                PM?
              </p>
            </div>
            <div className="flex items-center gap-xs mr-base">
              <span className="font-label-md text-label-md text-outline">
                10:50 AM
              </span>
              <span className="material-symbols-outlined text-[14px] text-primary">
                check_circle
              </span>
            </div>
          </div>
        </div>
        {/* <!-- MESSAGE INPUT --> */}
        <div className="p-lg bg-surface/50 backdrop-blur-md">
          <div className="max-w-4xl mx-auto flex items-end gap-md bg-surface-container-low p-sm rounded-2xl border border-white/30 chat-shadow">
            <button className="p-sm text-outline hover:text-primary transition-colors">
              <span className="material-symbols-outlined">add_circle</span>
            </button>
            <button className="p-sm text-outline hover:text-primary transition-colors">
              <span className="material-symbols-outlined">mood</span>
            </button>
            <textarea
              className="flex-1 bg-transparent border-none focus:ring-0 py-sm resize-none max-h-32 font-body-md text-body-md custom-scrollbar"
              placeholder="Type a message..."
            ></textarea>
            <Button
              size="icon"
              className="bg-primary hover:bg-primary/90 text-white rounded-xl transition-all cursor-pointer shadow-lg shadow-primary/20 flex items-center justify-center w-10 h-10"
            >
              <span className="material-symbols-outlined">send</span>
            </Button>
          </div>
          <p className="text-center mt-sm text-[10px] text-outline uppercase tracking-widest font-bold">
            Press Enter to Send
          </p>
        </div>
      </main>
    </div>
  );
};

export default Message;
