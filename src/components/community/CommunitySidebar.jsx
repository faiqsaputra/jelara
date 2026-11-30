import { useMemo, useState } from "react";
import { Search, Plus } from "lucide-react";

export default function CommunitySidebar({
  rooms = [],
  activeRoomId,
  onSelectRoom,
  onCreateRoom,
  className = "",
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRooms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return rooms;

    return rooms.filter((room) =>
      `${room.name} ${room.description ?? ""}`
        .toLowerCase()
        .includes(query),
    );
  }, [rooms, searchQuery]);

  const totalUnread = rooms.reduce(
    (total, room) => total + (room.unreadCount ?? 0),
    0,
  );

  return (
    <aside
      className={`jj-community-sidebar flex h-full w-full flex-col border-r border-[#E4EAE2] bg-[#FFFDF8] ${className}`}
    >
      <header className="border-b border-[#E8EDE5] px-5 py-5">
        <span className="text-[9px] font-black tracking-[0.16em] text-[#B68A4D]">
          JELAJAH JEPARA
        </span>

        <div className="mt-2 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-black tracking-tight text-[#183B45]">
              Ruang Cerita
            </h2>
            <p className="mt-1 text-[10px] text-[#83928A]">
              Temukan percakapan lokal.
            </p>
          </div>

          <span className="rounded-md bg-[#EAF3ED] px-2 py-1 font-mono text-[9px] font-bold text-[#075B75]">
            {rooms.length} RUANG
          </span>
        </div>
      </header>

      <div className="px-4 py-4">
        <label className="flex h-10 items-center gap-2 rounded-lg border border-[#E3E9E1] bg-white px-3 transition-colors focus-within:border-[#75B7B2]">
          <Search size={15} className="shrink-0 text-[#92A09A]" />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Cari ruang..."
            aria-label="Cari ruang komunitas"
            className="min-w-0 flex-1 bg-transparent text-xs text-[#183B45] outline-none placeholder:text-[#A1ADA5]"
          />
        </label>
      </div>

      <div className="flex items-center justify-between px-5 pb-3">
        <span className="text-[9px] font-black tracking-[0.13em] text-[#87978E]">
          RUANG KOMUNITAS
        </span>

        {totalUnread > 0 && (
          <span className="text-[9px] font-semibold text-[#A77D43]">
            {totalUnread} pesan baru
          </span>
        )}
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {filteredRooms.length > 0 ? (
          <div className="space-y-1">
            {filteredRooms.map((room) => {
              const isActive = activeRoomId === room.id;
              const unreadCount = room.unreadCount ?? 0;
              const memberCount = room.memberCount ?? 0;

              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onSelectRoom?.(room)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left transition-colors duration-200 ${
                    isActive
                      ? "border-[#DCE9DF] bg-[#EAF3ED]"
                      : "border-transparent hover:border-[#E8EDE5] hover:bg-[#F7F9F2]"
                  }`}
                >
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl font-heading text-sm font-black"
                    style={{
                      backgroundColor: room.colorLight ?? "#EAF3ED",
                      color: room.color ?? "#075B75",
                    }}
                  >
                    {room.shortName ?? room.name.slice(0, 1)}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={`truncate text-[12px] font-extrabold ${
                          isActive ? "text-[#075B75]" : "text-[#294B50]"
                        }`}
                      >
                        {room.name}
                      </span>

                      {unreadCount > 0 && (
                        <span className="grid h-[19px] min-w-[19px] shrink-0 place-items-center rounded-full bg-[#D58D43] px-1.5 text-[8px] font-black text-white">
                          {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                      )}
                    </span>

                    <span className="mt-1 block truncate text-[9px] leading-4 text-[#87958D]">
                      {room.description}
                    </span>

                    <span className="mt-1.5 flex items-center gap-2 text-[8px] text-[#9AA69E]">
                      {memberCount.toLocaleString("id-ID")} anggota
                      {room.onlineCount > 0 && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-[#65A77B]" />
                          <span>{room.onlineCount} online</span>
                        </>
                      )}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="px-4 py-12 text-center">
            <p className="text-xs font-bold text-[#71858A]">
              Ruang tidak ditemukan.
            </p>
            <p className="mt-1 text-[10px] text-[#A0AAA2]">
              Coba kata kunci lainnya.
            </p>
          </div>
        )}
      </nav>

      <footer className="border-t border-[#E8EDE5] p-4">
        {onCreateRoom && (
          <button
            type="button"
            onClick={onCreateRoom}
            className="flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#075B75] px-4 text-[10px] font-extrabold text-white transition-colors hover:bg-[#06485D]"
          >
            <Plus size={15} />
            Buat Ruang Baru
          </button>
        )}

        <p className="text-center text-[9px] leading-5 text-[#9AA69E]">
          Saling berbagi, saling menghargai.
          <br />
          Bagian dari Jelajah Jepara.
        </p>
      </footer>
    </aside>
  );
}