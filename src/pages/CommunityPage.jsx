import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ImagePlus, Send, X } from "lucide-react";

import CommunitySidebar from "../components/community/CommunitySidebar";

import {
  COMMUNITY_INITIAL_MESSAGES,
  COMMUNITY_ROOMS,
} from "../data/communityData";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function getCurrentTime() {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function createMessageId() {
  return globalThis.crypto?.randomUUID?.() ?? `message-${Date.now()}`;
}

export default function CommunityPage() {
  const [rooms, setRooms] = useState(COMMUNITY_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState(
    COMMUNITY_ROOMS[0]?.id ?? null,
  );
  const [mobileView, setMobileView] = useState("rooms");
  const [messagesByRoom, setMessagesByRoom] = useState(
    COMMUNITY_INITIAL_MESSAGES,
  );
  const [draft, setDraft] = useState("");
  const [pendingImage, setPendingImage] = useState(null);
  const [imageError, setImageError] = useState("");

  const messageListRef = useRef(null);
  const fileInputRef = useRef(null);
  const objectUrlsRef = useRef(new Set());

  const activeRoom =
    rooms.find((room) => room.id === activeRoomId) ?? null;

  const currentMessages = activeRoom
    ? messagesByRoom[activeRoom.id] ?? []
    : [];

  const selectRoom = (room) => {
    setActiveRoomId(room.id);
    setMobileView("chat");

    setRooms((current) =>
      current.map((item) =>
        item.id === room.id ? { ...item, unreadCount: 0 } : item,
      ),
    );
  };

  const selectImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");

    if (!file.type.startsWith("image/")) {
      setImageError("File yang dipilih harus berupa gambar.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Ukuran gambar maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    if (pendingImage?.url) {
      URL.revokeObjectURL(pendingImage.url);
      objectUrlsRef.current.delete(pendingImage.url);
    }

    const imageUrl = URL.createObjectURL(file);
    objectUrlsRef.current.add(imageUrl);

    setPendingImage({
      file,
      url: imageUrl,
      name: file.name,
    });

    event.target.value = "";
  };

  const removePendingImage = () => {
    if (pendingImage?.url) {
      URL.revokeObjectURL(pendingImage.url);
      objectUrlsRef.current.delete(pendingImage.url);
    }

    setPendingImage(null);
    setImageError("");
  };

  const sendMessage = (event) => {
    event.preventDefault();

    const content = draft.trim();

    if (!content && !pendingImage) return;
    if (!activeRoom) return;

    const newMessage = {
      id: createMessageId(),
      sender: "Kamu",
      initials: "KM",
      isOwn: true,
      type: pendingImage ? "image" : "text",
      text: content,
      imageUrl: pendingImage?.url ?? null,
      imageName: pendingImage?.name ?? null,
      time: getCurrentTime(),
    };

    setMessagesByRoom((current) => ({
      ...current,
      [activeRoom.id]: [
        ...(current[activeRoom.id] ?? []),
        newMessage,
      ],
    }));

    setDraft("");
    setPendingImage(null);
    setImageError("");
  };

  const handleComposerKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(event);
    }
  };

  useEffect(() => {
    const messageList = messageListRef.current;

    if (!messageList) return;

    const animationFrame = window.requestAnimationFrame(() => {
      messageList.scrollTo({
        top: messageList.scrollHeight,
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [activeRoomId, currentMessages.length]);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
    };
  }, []);

  return (
    <main className="min-h-[calc(100svh-5rem)] bg-[#F7F9F2] px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto flex h-[calc(100svh-7rem)] min-h-[520px] max-w-[1500px] overflow-hidden rounded-xl border border-[#E2EAE2] bg-white shadow-[0_10px_40px_rgba(24,59,69,0.06)]">
        <div
          className={`h-full w-full md:flex md:w-[320px] md:shrink-0 lg:w-[350px] ${
            mobileView === "rooms" ? "flex" : "hidden"
          }`}
        >
          <CommunitySidebar
            rooms={rooms}
            activeRoomId={activeRoomId}
            onSelectRoom={selectRoom}
          />
        </div>

        <section
          aria-label="Percakapan komunitas"
          className={`min-w-0 flex-1 flex-col bg-[#F9FAF6] ${
            mobileView === "chat" ? "flex" : "hidden"
          } md:flex`}
        >
          {activeRoom ? (
            <>
              <header className="flex min-h-[70px] shrink-0 items-center justify-between gap-3 border-b border-[#E8EDE5] bg-[#FFFDF8] px-4 py-3 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileView("rooms")}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#55736F] transition-colors hover:bg-[#EAF3ED] md:hidden"
                    aria-label="Kembali ke daftar ruang"
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-heading text-sm font-black"
                    style={{
                      backgroundColor: activeRoom.colorLight,
                      color: activeRoom.color,
                    }}
                  >
                    {activeRoom.shortName}
                  </span>

                  <div className="min-w-0">
                    <h1 className="truncate font-heading text-sm font-black text-[#183B45] sm:text-base">
                      {activeRoom.name}
                    </h1>

                    <p className="mt-1 truncate text-[9px] text-[#82938A]">
                      {activeRoom.memberCount.toLocaleString("id-ID")} anggota
                      <span className="mx-1.5">·</span>
                      <span className="text-[#639B79]">
                        {activeRoom.onlineCount} online
                      </span>
                    </p>
                  </div>
                </div>

                <span className="hidden rounded-full border border-[#DCE9DF] bg-[#EFF6EF] px-3 py-1.5 text-[8px] font-bold tracking-wide text-[#648674] sm:inline-flex">
                  RUANG PUBLIK
                </span>
              </header>

              <div
                ref={messageListRef}
                className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-7"
              >
                <div className="mx-auto max-w-[850px]">
                  <div className="mb-7 text-center">
                    <span className="inline-block rounded-full border border-[#E5EADF] bg-white px-3 py-1.5 text-[8px] font-bold text-[#8A9A90]">
                      AWAL PERCAKAPAN
                    </span>

                    <p className="mt-3 text-[10px] leading-5 text-[#91A097]">
                      Selamat datang di {activeRoom.name}. Bagikan pengalaman,
                      ajukan pertanyaan, dan hargai cerita anggota lainnya.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {currentMessages.map((message) => {
                      const isOwn = message.isOwn;

                      return (
                        <article
                          key={message.id}
                          className={`flex items-end gap-2.5 ${
                            isOwn ? "justify-end" : "justify-start"
                          }`}
                        >
                          {!isOwn && (
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E6EEE7] text-[9px] font-black text-[#55796B]">
                              {message.initials}
                            </span>
                          )}

                          <div
                            className={`flex max-w-[85%] flex-col ${
                              isOwn ? "items-end" : "items-start"
                            } sm:max-w-[70%]`}
                          >
                            {!isOwn && (
                              <span className="mb-1.5 px-1 text-[9px] font-extrabold text-[#55736F]">
                                {message.sender}
                              </span>
                            )}

                            <div
                              className={`min-w-0 overflow-hidden rounded-2xl px-3.5 py-3 shadow-[0_2px_8px_rgba(24,59,69,0.035)] ${
                                isOwn
                                  ? "rounded-br-md bg-[#E5F0E9] text-[#294B45]"
                                  : "rounded-bl-md border border-[#E8EDE5] bg-white text-[#455F5D]"
                              }`}
                            >
                              {message.imageUrl && (
                                <img
                                  src={message.imageUrl}
                                  alt={message.imageName || "Foto kiriman anggota"}
                                  className="mb-2 max-h-[300px] w-full rounded-lg object-cover"
                                />
                              )}

                              {message.text && (
                                <p className="whitespace-pre-wrap break-words text-[11px] leading-6">
                                  {message.text}
                                </p>
                              )}

                              <span
                                className={`mt-1.5 block text-right text-[8px] ${
                                  isOwn ? "text-[#81978A]" : "text-[#A0AAA3]"
                                }`}
                              >
                                {message.time}
                              </span>
                            </div>
                          </div>

                          {isOwn && (
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#075B75] text-[9px] font-black text-white">
                              KM
                            </span>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="shrink-0 border-t border-[#E8EDE5] bg-[#FFFDF8] px-3 py-3 sm:px-5">
                <div className="mx-auto max-w-[850px]">
                  {imageError && (
                    <p role="alert" className="mb-2 text-[10px] font-semibold text-[#C16E50]">
                      {imageError}
                    </p>
                  )}

                  {pendingImage && (
                    <div className="mb-3 flex items-center gap-3 rounded-lg border border-[#E2EAE2] bg-[#F7F9F2] p-2">
                      <img
                        src={pendingImage.url}
                        alt="Pratinjau foto"
                        className="h-14 w-14 rounded-md object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] font-bold text-[#496760]">
                          {pendingImage.name}
                        </p>
                        <p className="mt-1 text-[9px] text-[#8B9990]">
                          Foto siap dikirim
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={removePendingImage}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#9A8A7A] transition-colors hover:bg-[#F4E7DF] hover:text-[#B9654A]"
                        aria-label="Hapus foto"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )}

                  <form
                    onSubmit={sendMessage}
                    className="flex items-end gap-2"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={selectImage}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#E3E9E1] bg-white text-[#69877B] transition-colors hover:border-[#B6D4C4] hover:bg-[#EDF5ED]"
                      aria-label="Tambah foto"
                    >
                      <ImagePlus size={18} />
                    </button>

                    <textarea
                      rows={1}
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      onKeyDown={handleComposerKeyDown}
                      placeholder={`Tulis pesan di ${activeRoom.name}...`}
                      aria-label="Tulis pesan"
                      className="max-h-28 min-h-10 min-w-0 flex-1 resize-y rounded-lg border border-[#E3E9E1] bg-white px-3.5 py-2.5 text-[11px] leading-5 text-[#294B45] outline-none transition-colors placeholder:text-[#A0ACA3] focus:border-[#8ABBB1]"
                    />

                    <button
                      type="submit"
                      disabled={!draft.trim() && !pendingImage}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#075B75] text-white transition-colors hover:bg-[#06485D] disabled:cursor-not-allowed disabled:bg-[#B8C9C4]"
                      aria-label="Kirim pesan"
                    >
                      <Send size={16} />
                    </button>
                  </form>

                  <p className="mt-2 pl-1 text-[8px] text-[#9BA79D]">
                    Enter untuk mengirim · Shift + Enter untuk baris baru · Foto maksimal 5 MB
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <h2 className="font-heading text-xl font-black text-[#183B45]">
                Selamat datang di Ruang Cerita
              </h2>
              <p className="mt-2 max-w-sm text-xs leading-6 text-[#82938A]">
                Pilih ruang komunitas untuk mulai membaca dan bertukar cerita
                tentang Jepara.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}