import { Clock, MessageSquare, Phone, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <div className="h-full overflow-y-auto p-xl space-y-xl max-w-full mx-auto">
        {/* <!-- Favorites Section (Bento Inspired Grid) --> */}
        <section aria-labelledby="favorites-heading">
          <div className="flex items-center gap-sm mb-md">
            <Star className="text-secondary"/>
            <h3
              className="font-title-md text-title-md text-on-surface"
              id="favorites-heading"
            >
              Favorites
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {/* <!-- Fav Card 1 --> */}
            <div className="glass-card rounded-xl p-md flex flex-col items-center text-center">
              <div className="relative mb-md">
                <img
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                  data-alt="Close up portrait of a young woman with curly red hair and freckles, wearing a minimalist white shirt. The background is a soft, blurred modern office space with subtle blue and white lighting, creating an elegant and professional aesthetic consistent with a high-end corporate communication tool."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmuE6K5LWiKhTvW2bVWRr8EkAT2q3fAlw8KpPYyy6Tm9Dbx5QAugq1o5n65DinYTFeZI55l8pt_vZSYySEqEX1BrzBCJyvmQbGBQ7e6lSWoMLISEr89tNvlpfPgcybLCeQtNu22zQbnZBrMgCdQRLmo9WvqCM6qQ9jUX3X5YOdNtQZl35tqvbt_2eSnZYgKgSFokBStzS_FD5E08KRnQIbGhTinxfb4E0D1Bk-y0nynjpB5YDc7j0ZG9fB0FO24-zW_sVv95cu"
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>
              </div>
              <h4 className="font-title-md text-title-md text-primary mb-xs">
                Elena Vance
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-md px-sm">
                Lead UI Designer &amp; Accessibility Advocate. Let's build
                something beautiful!
              </p>
              <div className="flex gap-sm w-full">
                <Button size="lg" className="flex-1 bg-primary text-white rounded-lg font-title-md hover:bg-primary/90 transition-all cursor-pointer">
                  Message
                </Button>
                <Button size="lg" variant="outline" className="px-md border border-primary text-primary rounded-lg hover:bg-primary/5 transition-all cursor-pointer">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
           
          </div>
        </section>
        {/* <!-- Recent Contacts Section --> */}
        <section aria-labelledby="recent-heading">
          <div className="flex items-center gap-sm mb-md">       
              <Clock className="text-secondary"/>
            <h3
              className="font-title-md text-title-md text-on-surface"
              id="recent-heading"
            >
              Recent
            </h3>
          </div>
          <div className="glass-card rounded-xl overflow-hidden border border-white/20">
            <div className="divide-y divide-white/20">
              {/* <!-- Recent Item 1 --> */}
              <div className="flex items-center gap-md p-md hover:bg-surface-container-low transition-colors group">
                <img
                  className="w-12 h-12 rounded-full object-cover"
                  data-alt="A profile photo of a young man with blonde hair and a friendly expression, wearing a casual grey hoodie. Background is a bright, soft-focus outdoor park setting with natural daylight. Clean, modern, and youthful professional look."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHl7xkIpfIAxlodFdRkPXBajBZT5ogg8zbK4cPe0z8HP5eBT355ud8oaksFOPTgkKpw7Qgmvkm3EGCUGWVy9mZUNnQPL0JfFPBnxLUuvlY16hif49-6_z4JRKvZh8ve197VYQ7HCZx-bL1rhFMMYlO6aYBVa4EYA4g9zMbM6C84bZFWs-hcNdDiEJHIYKKfLWZBXJjsJkrCcmUBvgvkXkEsAge2C5f6Q51OSb3mFdGaI8CWyMF4ZSqwRSKLAlabXUb8SND4YOq"
                />
                <div className="flex-1">
                  <h5 className="font-title-md text-title-md text-on-surface">
                    Liam Carter
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Active 5m ago
                  </p>
                </div>
                <div className="flex items-center gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-base rounded-full bg-secondary-container/10 text-secondary hover:bg-secondary-container/20">
                    <MessageSquare />
                  </button>
                  <button className="p-base rounded-full bg-secondary-container/10 text-secondary hover:bg-secondary-container/20">
                    <Phone />
                  </button>
                </div>
              </div>
              {/* <!-- Recent Item 2 --> */}
              <div className="flex items-center gap-md p-md hover:bg-surface-container-low transition-colors group">
                <img
                  className="w-12 h-12 rounded-full object-cover"
                  data-alt="A portrait of a South Asian woman with long dark hair, wearing a mustard yellow top. She has a thoughtful expression and is posed against a white minimalist wall with a single green plant leaf visible in the corner. Sophisticated and modern professional headshot."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5dvEOE7JbYyy15pnrUR9uiymc8ujBWtOhjS7MY3UCiGpFmj3LWqv6Blr8ze8DbNTHC5YZVxCwUa8XFCCLf13LALsOIY1QENCSdekkpVoulkfq_zRIMeJd4ex4XVqvgHXoVm3QnpdtxYKYkoLo2he5E7ApYQdsl7pYPvVqa1NItDRnsmAzCBX9HR9YQ5RlRDJyh39SXxKgEWbMMBj33x6vVVuf2wO9Liw870UHWGLhI7sNfRKnFCl9JPIFDpik3YazdEfSuFzw"
                />
                <div className="flex-1">
                  <h5 className="font-title-md text-title-md text-on-surface">
                    Ananya Gupta
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Active 2h ago
                  </p>
                </div>
                <div className="flex items-center gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-base rounded-full bg-secondary-container/10 text-secondary hover:bg-secondary-container/20">
                    <span
                      className="material-symbols-outlined"
                      data-icon="chat"
                    >
                      chat
                    </span>
                  </button>
                  <button className="p-base rounded-full bg-secondary-container/10 text-secondary hover:bg-secondary-container/20">
                    <span
                      className="material-symbols-outlined"
                      data-icon="call"
                    >
                      call
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- All Contacts Section (List View) --> */}
        <section aria-labelledby="all-heading">
          <div className="flex justify-between items-center mb-md">
            <div className="flex items-center gap-sm">
              <Users className="text-secondary" />
              <h3
                className="font-title-md text-title-md text-on-surface"
                id="all-heading"
              >
                All Contacts
              </h3>
            </div>
            <div className="flex gap-xs bg-surface-container-high p-[2px] rounded-lg">
              <button className="bg-white px-md py-xs rounded-md shadow-sm text-primary font-bold">
                <span
                  className="material-symbols-outlined text-[20px]"
                  data-icon="view_list"
                >
                  view_list
                </span>
              </button>
              <button className="px-md py-xs rounded-md text-on-surface-variant hover:bg-white/50">
                <span
                  className="material-symbols-outlined text-[20px]"
                  data-icon="grid_view"
                >
                  grid_view
                </span>
              </button>
            </div>
          </div>
          <div className="space-y-sm">
            {/* <!-- Alphabetical Group A --> */}
            <div className="sticky top-16 bg-background/80 backdrop-blur-md py-sm z-30 font-label-md text-primary px-sm">
              A
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {/* <!-- Contact A1 --> */}
              <div className="glass-card flex items-center gap-md p-md rounded-xl">
                <img
                  className="w-14 h-14 rounded-full object-cover"
                  data-alt="Portrait of an older man with silver hair and a kind face, wearing a navy blue turtleneck. The background is a modern home library with soft, warm bokeh lights. The image conveys wisdom, experience, and a high-end corporate lifestyle."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEvOEHsB6EG8Xir3DwqlNz72YBLvMEXJeEM6nBwLCh1SWbS2YqYgJ8yaT39pFQARVV9ZvD7pUCyP44TQG2u7B6bG--o-GQs3wNMvpwz1lsGTtBWSZ3nQutofkklfT_O2CK8pHuTOISP8SJFbHS7y6I0tModCBveE4uaMc6A34H95kOgQHhjSSY4FwaRt4KyTpRAnxct9KUvi_QZUy7a6AFdEWq9SN01RLVtEnar_rQglwfADgaIMbA9jCq3Ba0UNWHqqKUVBei"
                />
                <div className="flex-1">
                  <h5 className="font-title-md text-title-md text-on-surface">
                    Arthur Morgan
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px]">
                    Senior Consultant at Nexus Analytics
                  </p>
                </div>
                <div className="flex gap-xs">
                  <button className="p-sm rounded-lg hover:bg-primary/10 text-primary transition-all">
                    <span
                      className="material-symbols-outlined"
                      data-icon="chat"
                    >
                      chat
                    </span>
                  </button>
                  <button className="p-sm rounded-lg hover:bg-primary/10 text-primary transition-all">
                    <span
                      className="material-symbols-outlined"
                      data-icon="more_vert"
                    >
                      more_vert
                    </span>
                  </button>
                </div>
              </div>
              {/* <!-- Contact A2 --> */}
              <div className="glass-card flex items-center gap-md p-md rounded-xl">
                <img
                  className="w-14 h-14 rounded-full object-cover"
                  data-alt="A portrait of a young woman with short blonde hair and bright blue eyes, wearing a white denim jacket. She is smiling in a bright sunlit balcony with urban buildings in the background. The mood is fresh, modern, and energetic."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1e7mVadRBIQlGOqGsi80ptBdmqiykbnOZARNhi5Fz2wYwauWVQNwalOPzUuAr-8Pi0SRCXRCudRUemiUWgErcXoAxdO97O0YBwO005ug7pkHf80BYZ6GbPJFOLWH2xkKgeVtpLmnjwmwBeUK7O4CKFZxuRyApTt7mjZZOPrSyJR4h_Jcntds_YrElaJsrJhwdHM1YNlZLJ_DY-UEOhjqLcfvhpe_noFrmFq1eEpXhStifoVp94aKcPhF7ScMVhFvGmmn1Fd98"
                />
                <div className="flex-1">
                  <h5 className="font-title-md text-title-md text-on-surface">
                    Alice Cooper
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px]">
                    Content Specialist
                  </p>
                </div>
                <div className="flex gap-xs">
                  <button className="p-sm rounded-lg hover:bg-primary/10 text-primary transition-all">
                    <span
                      className="material-symbols-outlined"
                      data-icon="chat"
                    >
                      chat
                    </span>
                  </button>
                  <button className="p-sm rounded-lg hover:bg-primary/10 text-primary transition-all">
                    <span
                      className="material-symbols-outlined"
                      data-icon="more_vert"
                    >
                      more_vert
                    </span>
                  </button>
                </div>
              </div>
            </div>
            {/* <!-- Alphabetical Group B --> */}
            <div className="sticky top-16 bg-background/80 backdrop-blur-md py-sm z-30 font-label-md text-primary px-sm">
              B
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {/* <!-- Contact B1 --> */}
              <div className="glass-card flex items-center gap-md p-md rounded-xl">
                <div className="w-14 h-14 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-bold text-headline-lg">
                  BW
                </div>
                <div className="flex-1">
                  <h5 className="font-title-md text-title-md text-on-surface">
                    Bruce Wayne
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[200px]">
                    CEO of Wayne Enterprises
                  </p>
                </div>
                <div className="flex gap-xs">
                  <button className="p-sm rounded-lg hover:bg-primary/10 text-primary transition-all">
                    <span
                      className="material-symbols-outlined"
                      data-icon="chat"
                    >
                      chat
                    </span>
                  </button>
                  <button className="p-sm rounded-lg hover:bg-primary/10 text-primary transition-all">
                    <span
                      className="material-symbols-outlined"
                      data-icon="more_vert"
                    >
                      more_vert
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

  );
};

export default Contact;
