import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useUser } from "./context/UserContext";
import { Star } from "lucide-react";

const Dashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  return (
    <div className="h-full overflow-y-auto p-xl space-y-xl max-w-full mx-auto">
      {/* <!-- Section 1: Welcome --> */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div className="md:col-span-2 glass-panel p-xl rounded-xl shadow-[0_4px_20px_rgba(0,102,255,0.05)] flex flex-col justify-between overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-sm">
              Welcome back, {user?.fullName}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w">
              It's great day to start chatting{" "}
              <span className="font-bold text-primary">
                5 unread messages
              </span>{" "}
              from 3 different conversations.
            </p>
            <div className="mt-lg flex gap-md">
              <Button onClick={() => navigate("/messages")} size="lg" className="rounded-lg font-title-md bg-primary text-white shadow-md hover:shadow-lg transition-all cursor-pointer">
                View All
              </Button>
              <Button size="lg" variant="outline" className="rounded-lg font-title-md border-primary text-primary hover:bg-primary/5 transition-all cursor-pointer">
                Schedule
              </Button>
            </div>
          </div>
        </div>
        <div className="bg-primary-container text-on-primary-container p-xl rounded-xl shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-lg opacity-20">
           <Star />
          </div>
          <h3 className="font-title-md text-title-md mb-sm">Dự án Alpha</h3>
          <p className="font-label-md text-label-md uppercase tracking-widest opacity-80 mb-md">
            Tiến độ hiện tại
          </p>
          <div className="flex items-end gap-sm mb-sm">
            <span className="text-4xl font-black">75%</span>
            <span className="text-on-primary-container/70 mb-1">
              +12% tuần này
            </span>
          </div>
          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
            <div className="bg-white h-full transition-all duration-1000"></div>
          </div>
          <p className="mt-lg font-body-sm text-body-sm">
            Đừng quên nộp báo cáo vào chiều nay lúc 5h!
          </p>
        </div>
      </section>
      {/* <!-- Grid Layout for Activity & Contacts --> */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
        {/* <!-- Section 2: Recent Activity (65%) --> */}
        <section className="lg:col-span-8 space-y-md">
          <div className="flex items-center justify-between px-xs">
            <h3 className="font-title-md text-title-md text-on-surface">
              Hoạt động gần đây
            </h3>
            <a className="text-primary font-label-md hover:underline" href="#">
              Xem lịch sử
            </a>
          </div>
          <div className="space-y-sm">
            {/* <!-- Message Card --> */}
            <div className="glass-panel p-md rounded-xl flex items-center gap-md hover:shadow-md transition-all cursor-pointer group">
              <img
                className="w-12 h-12 rounded-full object-cover"
                data-alt="Profile photo of a professional woman with brown hair, in a creative studio setting, warm natural lighting, professional yet approachable vibe. The color scheme features soft neutrals and light blue accents."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyhyag11Fos6y78s8tXdRgiaNZ0KgG1Kq6yiYvGGZlOt15mQDzoxa-UewCfCJ9RU-ti2vGmz8xD7cRtlRu7oHipZQHaB_eSRTQIOGSbPwCCV1FZgmCNbiASWa-g47KF8M-0FSUXS78xu_GqfDgdLRwudyZ0W4OIfubxpkxaP-WEr5lRJjGQsvAdyA3zzD-xuR7KyiBumCYhipPS2LTTakeI_kAN3yRrRzIcXy8cMzur05IhZKBDhOAWF64JsQvl06IvZJLykEK"
              />
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-xs">
                  <h4 className="font-title-md text-on-surface group-hover:text-primary transition-colors">
                    Mai Phương
                  </h4>
                  <span className="font-label-md text-outline">10:45 AM</span>
                </div>
                <p className="font-body-sm text-on-surface-variant truncate">
                  "Chào Alex, mình đã nhận được bản thiết kế mới rồi nhé. Trông
                  rất tuyệt..."
                </p>
              </div>
            </div>
            <div className="glass-panel p-md rounded-xl flex items-center gap-md hover:shadow-md transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined">group</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-xs">
                  <h4 className="font-title-md text-on-surface group-hover:text-primary transition-colors">
                    Nhóm Thiết Kế UI/UX
                  </h4>
                  <span className="font-label-md text-outline">Hôm qua</span>
                </div>
                <p className="font-body-sm text-on-surface-variant truncate">
                  Trần Hoàng đã gửi 3 tệp đính kèm vào kênh #feedback-design
                </p>
              </div>
            </div>
            <div className="glass-panel p-md rounded-xl flex items-center gap-md hover:shadow-md transition-all cursor-pointer group">
              <img
                className="w-12 h-12 rounded-full object-cover"
                data-alt="A portrait of a male software developer, glasses, focused expression, cinematic office lighting with blue and orange tones. The style is modern corporate with a high-tech minimalist feel."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoDRze4MdD2LUK_HNCfEWTsFXV601144mCSl3bqwUXcFaYj7naCy0fTKponzSRYXZrQHUKdzZ4vBnV1viGLvtwe_3T7LpDZ8bfY5Jt9i6l5HckyNl7vaRYkH8ejGdpMgHjZjLD1k-3JBsJTpJ2hnG9h_jdY1rualpVeTUmkSU_HeEWae4vBPPc3tGS8GKsex2Zo3u5cHB9fzhYzERAciYzphmiFrkNXeuOPZF8vvKHwL_V904aJiL6zNqCU5Z9oi4xqR8YP9sI"
              />
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-xs">
                  <h4 className="font-title-md text-on-surface group-hover:text-primary transition-colors">
                    Lâm Vũ
                  </h4>
                  <span className="font-label-md text-outline">
                    2 ngày trước
                  </span>
                </div>
                <p className="font-body-sm text-on-surface-variant truncate">
                  "Đã hoàn thành merge bản cập nhật v2.4 lên main branch. Bạn
                  check lại nhé!"
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- Section 3: Active Contacts (35%) --> */}
        <section className="lg:col-span-4 space-y-md">
          <div className="flex items-center justify-between px-xs">
            <h3 className="font-title-md text-title-md text-on-surface">
              Đang hoạt động (8)
            </h3>
          </div>
          <div className="glass-panel p-md rounded-xl divide-y divide-outline-variant/10">
            {/* <!-- Contact Item --> */}
            <div className="flex items-center gap-md py-sm hover:bg-primary/5 rounded-lg transition-colors px-sm cursor-pointer">
              <div className="relative">
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  data-alt="Headshot of a friendly colleague with a warm expression, modern casual clothing, in a blurred co-working space. Bright lighting, vibrant skin tones, high-quality professional aesthetics."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuALzpah4R63yxlf0AUs5bU5i3nVbmirM8JnIwWEnRIpJ_ozYMIWsgnfsSlnurrAwmP64xh3jDdRPq7vAG0kQpnP7BfIgRAudT6VjmDY7nTaR3eAlSZ6cTPPNtd7vFB6cQFM2WnoITNwf94FxPoFZ3ieTkVyhYaxReTI19qFqfsGtPnaqoOFWUuEI0L2_hngCJzas1IYgH5I7-2VcXfAoeZFckuHfKm9n1GMUgbGoaF5Iax1Q4bDKrLxOH8lSYgaeeLEyzyJaUCT"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <span className="font-body-md text-on-surface">Minh Anh</span>
            </div>
            <div className="flex items-center gap-md py-sm hover:bg-primary/5 rounded-lg transition-colors px-sm cursor-pointer">
              <div className="relative">
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  data-alt="Portrait of a creative professional in a bright design studio, modern minimalist style. Soft focus background, high-key lighting, professional light-mode aesthetic."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeGTcqhBVvkOBFfmK3X4YZgcYl6M-_DeP71K9iBAlRm-MnHaIIOJjXI8uyjPOtdW0pOWnlWeHARkJVjtlggHxE1RX9-5Ogz5mXsRMPIRy-XxfMv3MYkw0YAbbuHr9HgMjXW9nUP9rX4oa-FENjyUzSF3Zkl1oKHN_T9Fs4UGzLSxKL48yAyCLh_tbfHTGfM-m_qeAPflp1MJ4j5gg-1Dnv4eRtXHZ-vdfXiI3sov320THOsszjMIoeedKA0uwNDI_ezOgJ4O3q"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <span className="font-body-md text-on-surface">Thanh Tâm</span>
            </div>
            <div className="flex items-center gap-md py-sm hover:bg-primary/5 rounded-lg transition-colors px-sm cursor-pointer">
              <div className="relative">
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  data-alt="Male professional headshot, confident posture, bright clean tech office environment. Sharp details, soft global illumination, professional digital art style."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPDYxNBqKFRhJN8ly-OYC9LrQ6DdkaJnbyK24RkdviqXZYP3A2o7Rd-7frzM5od-IOysS1xWKwsJnOdEg3Fr3qdL_Up3j27hgSenYE4D5cMUpSBcsckhwm8hWhh5Y3QGDcI3AcGpKe1ASMmTJ6GFTtDAcue2rcSl0NZtyeYYzymxy3yttHizwJTiPKTTfMGWI03u2q3bieZF0eBD26Wl2CegODQlm7uBl1UHXO0p4ZVG5Xrygc2uFaPB0u5jXwRc1zasbUo7CD"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <span className="font-body-md text-on-surface">Đức Duy</span>
            </div>
            <div className="flex items-center gap-md py-sm hover:bg-primary/5 rounded-lg transition-colors px-sm cursor-pointer">
              <div className="relative">
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  data-alt="Female executive portrait, sleek modern style, clean corporate lighting. Glassmorphism background effect, elegant blue and silver color palette."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjxfnpnoBFCN2ZQAy24AV0zZvNmrOigxRyIt6F-nWEVbK3nYl9FKHnaPprmS981sAvs6fvOrNaqM3fmgnY2Mn1PAuqnd9dztE9h_G-tecJ9XpsVw4eKhSyx1FHVm0ff2822JGUBSlsoDRKyXlEovL6rVdnQBpDhlQS5yYFIhDvMzsJlLS-GpNeJUnUWqjMPXli6xM4U7lnHXfKK9zN1J450xr4dq7QRBmUmaJ3n4FN4G5_bYfA0A7SIEhkWkaViybClQEZ9niK"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <span className="font-body-md text-on-surface">Hoàng Yến</span>
            </div>
            <button className="w-full text-center py-sm text-primary font-label-md mt-sm hover:underline transition-all">
              Xem thêm liên hệ
            </button>
          </div>
        </section>
      </div>
      {/* <!-- Section 4: Quick Actions --> */}
      <section className="space-y-md">
        <h3 className="font-title-md text-title-md text-on-surface px-xs">
          Lối tắt nhanh
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
          <button className="glass-panel p-lg rounded-xl flex flex-col items-center gap-sm hover:bg-primary hover:text-white transition-all group shadow-sm hover:shadow-lg">
            <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl">
              add_comment
            </span>
            <span className="font-title-md text-sm text-center">
              Trò chuyện mới
            </span>
          </button>
          <button className="glass-panel p-lg rounded-xl flex flex-col items-center gap-sm hover:bg-primary hover:text-white transition-all group shadow-sm hover:shadow-lg">
            <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl">
              group_add
            </span>
            <span className="font-title-md text-sm text-center">
              Tạo nhóm mới
            </span>
          </button>
          <button className="glass-panel p-lg rounded-xl flex flex-col items-center gap-sm hover:bg-primary hover:text-white transition-all group shadow-sm hover:shadow-lg">
            <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl">
              cloud_upload
            </span>
            <span className="font-title-md text-sm text-center">
              Tải lên tệp
            </span>
          </button>
          <button className="glass-panel p-lg rounded-xl flex flex-col items-center gap-sm hover:bg-primary hover:text-white transition-all group shadow-sm hover:shadow-lg">
            <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl">
              history
            </span>
            <span className="font-title-md text-sm text-center">
              File gần đây
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
