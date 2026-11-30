import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";

import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Dices,
  Map,
  MapPin,
  Minus,
  Plus,
  Blocks,
} from "lucide-react";

import {
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./ExploreSection.css";

import {
  destinationById,
  destinations,
  filters,
  mapBounds,
  routeGroups,
} from "../../data/exploreData";

const STORAGE_KEYS = {
  saved: "jj-adventure-collection",
  visited: "jj-adventure-visited",
};

const DICE_PIPS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function readStoredIds(key) {
  try {
    const value = JSON.parse(
      window.localStorage.getItem(key) || "[]"
    );

    return Array.isArray(value)
      ? value.filter((id) => Boolean(destinationById[id]))
      : [];
  } catch {
    return [];
  }
}

function createMarkerIcon(destination, isActive) {
  return L.divIcon({
    className: "jj-map-marker-host",
    html: `
      <span class="jj-map-marker ${isActive ? "is-active" : ""}" style="--marker-color:${destination.color}">
        <span class="jj-map-marker__body">
          <span class="jj-map-marker__number">${destination.number}</span>
        </span>
      </span>
    `,
    iconSize: [50, 56],
    iconAnchor: [25, 28],
  });
}

function DestinationMarker({
  destination,
  isActive,
  onSelect,
}) {
  const icon = useMemo(
    () => createMarkerIcon(destination, isActive),
    [destination, isActive]
  );

  return (
    <Marker
      position={destination.position}
      icon={icon}
      title={destination.name}
      eventHandlers={{
        click: () => onSelect(destination.id),
      }}
      riseOnHover
    >
      <Tooltip
        direction="top"
        offset={[0, -20]}
        className="jj-map-tooltip"
      >
        {destination.name}
      </Tooltip>
    </Marker>
  );
}

function MapCamera({ active }) {
  const map = useMap();

  const initialized = useRef(false);
  const previousId = useRef(active.id);

  useEffect(() => {
    const compact = window.innerWidth < 768;
    const tablet = window.innerWidth < 1200;

    map.fitBounds(mapBounds, {
      paddingTopLeft: compact
        ? [35, 70]
        : tablet
          ? [205, 75]
          : [270, 95],

      paddingBottomRight: compact
        ? [35, 180]
        : tablet
          ? [325, 175]
          : [380, 190],

      maxZoom: compact ? 8.7 : 9.6,
      animate: false,
    });

    const timer = window.setTimeout(
      () => map.invalidateSize(),
      180
    );

    initialized.current = true;

    return () => window.clearTimeout(timer);
  }, [map]);

  useEffect(() => {
    if (
      !initialized.current ||
      previousId.current === active.id
    ) return;

    previousId.current = active.id;

    map.flyTo(
      active.position,
      active.zoom ?? 12.5,
      {
        duration: 1.25,
        easeLinearity: 0.24,
      }
    );
  }, [active, map]);

  return null;
}

function MapControls() {
  const map = useMap();

  const buttonClass =
    "grid size-10 place-items-center rounded-xl border border-white/25 bg-[#063A4A]/90 text-white shadow-lg shadow-black/20 backdrop-blur-lg transition hover:-translate-y-0.5 hover:bg-[#087B98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C879]";

  return (
    <div className="jj-adventure__map-controls absolute bottom-[185px] left-5 z-[650] flex flex-col gap-2 sm:bottom-[195px] sm:left-8">

      <button
        type="button"
        className={buttonClass}
        onClick={() => map.zoomIn(1)}
        aria-label="Perbesar peta"
      >
        <Plus size={17} />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => map.zoomOut(1)}
        aria-label="Perkecil peta"
      >
        <Minus size={17} />
      </button>

      <button
        type="button"
        className="grid size-10 place-items-center rounded-xl border border-[#E7C98F]/70 bg-[#FFF5DF] text-[#075B75] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
        onClick={() =>
          map.flyToBounds(mapBounds, {
            padding: [45, 45],
            duration: 1.2,
          })
        }
        aria-label="Atur ulang tampilan peta"
      >
        <Compass size={16} />
      </button>

    </div>
  );
}

function AdventureRoutes() {
  return (
    <>
      {routeGroups.map((group, index) => {
        const positions = group
          .map((id) => destinationById[id]?.position)
          .filter(Boolean);

        if (positions.length < 2) return null;

        return (
          <div key={`route-${index}`}>

            <Polyline
              positions={positions}
              pathOptions={{
                color: "#082F38",
                weight: 10,
                opacity: 0.3,
                lineCap: "round",
                lineJoin: "round",
                interactive: false,
              }}
            />

            <Polyline
              positions={positions}
              pathOptions={{
                color: "#FFF5D9",
                weight: 6,
                opacity: 0.96,
                dashArray: "2 15",
                lineCap: "round",
                lineJoin: "round",
                className: "jj-map-route",
                interactive: false,
              }}
            />

            <Polyline
              positions={positions}
              pathOptions={{
                color: "#D8A95F",
                weight: 2,
                opacity: 0.9,
                dashArray: "4 16",
                lineCap: "round",
                className: "jj-map-route-highlight",
                interactive: false,
              }}
            />

          </div>
        );
      })}
    </>
  );
}

function DiceFace({ value }) {
  const visiblePips = DICE_PIPS[value] ?? DICE_PIPS[1];

  return (
    <span className="jj-dice__face" aria-hidden="true">
      {Array.from({ length: 9 }, (_, index) => (
        <span
          key={index}
          className={`jj-dice__pip ${
            visiblePips.includes(index) ? "is-visible" : ""
          }`}
        />
      ))}
    </span>
  );
}

function DicePanel({
  value,
  isRolling,
  lastMove,
  onRoll,
}) {
  return (
    <section
      className="flex min-h-[78px] items-center gap-3 rounded-[19px] border border-white/20 bg-gradient-to-br from-[#063A4A]/95 to-[#075B75]/90 px-3.5 py-3 text-white shadow-[0_12px_28px_rgba(0,20,30,.24)] backdrop-blur-xl"
      aria-label="Permainan dadu jelajah"
    >

      <div
        className={`jj-dice shrink-0 ${
          isRolling ? "is-rolling" : ""
        }`}
        aria-label={`Dadu menunjukkan angka ${value}`}
      >
        <DiceFace value={value} />
      </div>

      <div className="min-w-0 flex-1">

        <span className="flex items-center gap-1.5 text-[7px] font-black tracking-[.15em] text-[#F2C879] sm:text-[8px]">
          {isRolling
            ? "DADU BERPUTAR"
            : lastMove
              ? `MAJU ${lastMove.steps} PETAK`
              : "GILIRAN PETUALANGANMU"}
        </span>

        <strong className="mt-1 block truncate text-[10px] font-extrabold sm:text-[11px]">
          {isRolling
            ? "Menentukan tujuan..."
            : lastMove
              ? lastMove.to.name
              : `${value} langkah tersedia`}
        </strong>

        <p className="mt-0.5 text-[8px] leading-4 text-white/60">
          Dadu menentukan jumlah petak perjalanan.
        </p>

      </div>

      <button
        type="button"
        onClick={onRoll}
        disabled={isRolling}
        className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-gradient-to-br from-[#D19B61] to-[#B77B43] px-3 text-[8px] font-black text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-60 sm:px-3.5 sm:text-[9px]"
      >
        <Dices
          size={14}
          className={isRolling ? "animate-spin" : ""}
        />

        {isRolling ? "Mengocok" : "Lempar"}
      </button>

    </section>
  );
}

function DestinationGallery({ destination }) {
  const images = destination.gallery?.length
    ? destination.gallery
    : [destination.image];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [destination.id]);

  const changeSlide = (direction) => {
    setActiveSlide(
      (current) =>
        (current + direction + images.length) % images.length
    );
  };

  return (
    <div className="group relative isolate aspect-[16/9] overflow-hidden rounded-[15px] border-[3px] border-white bg-gradient-to-br from-[#7CCBC5] via-[#237A89] to-[#075B75] shadow-[0_6px_18px_rgba(6,58,74,.18)]">

      <span className="absolute inset-0 grid place-items-center text-[9px] font-bold tracking-wider text-white/80">
        FOTO DESTINASI
      </span>

      <img
        key={`${destination.id}-${activeSlide}`}
        src={images[activeSlide]}
        alt={`${destination.name}, foto ${activeSlide + 1}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={(event) =>
          event.currentTarget.classList.add("is-broken")
        }
        className="jj-gallery-image relative z-[1] h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]"
      />

      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#062F3A]/65 via-transparent to-[#062F3A]/10" />

      <span className="absolute bottom-2.5 left-2.5 z-[3] inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#063A4A]/85 px-2.5 py-1.5 text-[8px] font-extrabold text-white backdrop-blur-md">
        <MapPin size={10} />
        {destination.district}
      </span>

      <span className="absolute right-2.5 top-2.5 z-[3] rounded-lg border border-white/40 bg-[#FFF4DD]/90 px-2 py-1 text-[7px] font-black tracking-widest text-[#795832]">
        JEPARA
      </span>

      <span className="absolute bottom-2.5 right-2.5 z-[3] rounded-full bg-black/45 px-2 py-1 text-[8px] font-black text-white backdrop-blur-sm">
        {String(activeSlide + 1).padStart(2, "0")}
        {" / "}
        {String(images.length).padStart(2, "0")}
      </span>

      {images.length > 1 && (
        <>

          <button
            type="button"
            onClick={() => changeSlide(-1)}
            aria-label="Foto sebelumnya"
            className="absolute left-2 top-1/2 z-[4] grid size-8 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-[#063A4A]/65 text-white opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100 focus-visible:opacity-100 max-md:opacity-100"
          >
            <ChevronLeft size={17} />
          </button>

          <button
            type="button"
            onClick={() => changeSlide(1)}
            aria-label="Foto berikutnya"
            className="absolute right-2 top-1/2 z-[4] grid size-8 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-[#063A4A]/65 text-white opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100 focus-visible:opacity-100 max-md:opacity-100"
          >
            <ChevronRight size={17} />
          </button>

          <div className="absolute bottom-3 left-1/2 z-[4] flex -translate-x-1/2 items-center gap-1.5">
            {images.map((image, index) => (
              <button
                key={`${destination.id}-slide-${index}`}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Tampilkan foto ${index + 1}`}
                aria-pressed={activeSlide === index}
                className={`h-1.5 rounded-full transition-all ${
                  activeSlide === index
                    ? "w-5 bg-[#F2C879]"
                    : "w-1.5 bg-white/75 hover:bg-white"
                }`}
              />
            ))}
          </div>

        </>
      )}

    </div>
  );
}

function InfoBlock({
  title,
  children,
  icon: Icon,
  tone = "cream",
}) {
  const tones = {
    cream: "border-[#D4B782] bg-[#F5E9CF] text-[#735C3E]",
    green: "border-[#B6CEAD] bg-[#E8F0E1] text-[#52745D]",
    blue: "border-[#B6D9D9] bg-[#E5F1EF] text-[#376B70]",
  };

  return (
    <section className={`rounded-xl border px-3.5 py-3 ${tones[tone]}`}>

      <span className="flex items-center gap-1.5 text-[7px] font-black tracking-[.16em] opacity-80">
        {Icon && <Icon size={11} />}
        {title}
      </span>

      <div className="mt-1.5 text-[9px] leading-[1.65] sm:text-[10px]">
        {children}
      </div>

    </section>
  );
}

function PropertyCard({
  destination,
  saved,
  onSave,
}) {
  const CategoryIcon =
    filters.find(
      (filter) => filter.id === destination.category
    )?.icon ?? Compass;

  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    setShowAnswer(false);
  }, [destination.id]);

  return (
    <article
      className={`jj-property-card relative flex max-h-[min(51svh,470px)] min-h-0 w-full flex-col overflow-y-auto overscroll-contain rounded-[25px] border-[6px] border-[#9B683C] bg-[#FFF4DD] text-[#063A4A] shadow-[0_24px_60px_rgba(0,25,35,.34)] md:max-h-[calc(100svh-455px)] max-md:max-h-none ${
        saved ? "is-collected" : ""
      }`}
    >

      <div className="jj-property-card__grain pointer-events-none absolute inset-0" />

      <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between gap-2 border-b border-[#D6B982] bg-[#F8E8C8] px-3.5 py-3 sm:px-4">

        <span
          className="inline-flex max-w-[75%] items-center gap-1.5 rounded-full px-3 py-1.5 text-[7px] font-black tracking-[.12em] text-white sm:text-[8px]"
          style={{ backgroundColor: destination.color }}
        >
          <CategoryIcon size={11} />
          <span className="truncate">
            {destination.categoryLabel}
          </span>
        </span>

        <span className="shrink-0 font-mono text-[8px] font-black tracking-wider text-[#906B43] sm:text-[9px]">
          PETAK {destination.number}
        </span>

      </div>

      <div className="relative z-[1] space-y-3.5 p-3.5 sm:space-y-4 sm:p-4">

        {saved && (
          <div className="absolute right-5 top-5 z-[5] rotate-[-8deg] rounded-md border-2 border-[#4D9878] bg-[#E2F0E4]/95 px-2 py-1 text-[7px] font-black tracking-[.16em] text-[#397A63] shadow-sm">
            TERSIMPAN
          </div>
        )}

        <DestinationGallery destination={destination} />

        <div className="px-1 text-center">

          <p className="text-[7px] font-black tracking-[.2em] text-[#A17743]">
            {destination.type.toUpperCase()} DESTINATION
          </p>

          <h3 className="mt-1.5 font-heading text-[22px] font-black leading-[1.08] tracking-[-.045em] text-[#063A4A] sm:text-[25px]">
            {destination.name}
          </h3>

          <div className="mx-auto my-2.5 flex max-w-[180px] items-center gap-2">
            <span className="h-px flex-1 bg-[#CBA56D]" />
            <span className="size-2 rotate-45 border border-[#B47D45]" />
            <span className="h-px flex-1 bg-[#CBA56D]" />
          </div>

          <p className="text-[10px] leading-[1.7] text-[#5F7775] sm:text-[11px]">
            {destination.description}
          </p>

        </div>

        <InfoBlock title="CERITA DI BALIK PETAK">
          {destination.story}
        </InfoBlock>

        <InfoBlock
          title="MISI JELAJAH"
          icon={Compass}
          tone="blue"
        >
          {destination.mission}
        </InfoBlock>

        <InfoBlock
          title="TAHUKAH KAMU?"
          icon={Blocks}
          tone="green"
        >
          {destination.funFact}
        </InfoBlock>

        <InfoBlock title="TANTANGAN PENJELAJAH">

          <p className="font-bold">
            {destination.quizQuestion}
          </p>

          {showAnswer ? (
            <p className="mt-2 border-t border-[#CDB58D] pt-2 text-[#52745D]">
              {destination.quizAnswer}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowAnswer(true)}
              className="mt-2 inline-flex items-center gap-1.5 font-black text-[#075B75] transition hover:gap-2.5"
            >
              Buka jawaban
              <ArrowRight size={12} />
            </button>
          )}

        </InfoBlock>

        <div className="flex flex-wrap justify-center gap-1.5">
          {destination.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#D8C5A1] bg-white/75 px-2.5 py-1.5 text-[8px] font-bold text-[#8A7556]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_44px] gap-2">

          <button
            type="button"
            onClick={onSave}
            aria-pressed={saved}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 text-[9px] font-black transition-all duration-300 sm:text-[10px] ${
              saved
                ? "bg-[#DDEEE2] text-[#397A63] hover:bg-[#CFE7D6]"
                : "bg-[#075B75] text-white shadow-lg shadow-[#075B75]/20 hover:-translate-y-0.5 hover:bg-[#087E9D]"
            }`}
          >
            {saved
              ? <BookmarkCheck size={15} />
              : <Bookmark size={15} />
            }

            {saved
              ? "Sudah di koleksi"
              : "Ambil kartu ini"
            }
          </button>

          <a
            href={destination.sourceUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Baca sumber informasi destinasi"
            className="grid min-h-11 place-items-center rounded-full border border-[#CBA56D] bg-white text-[#906B43] transition hover:-translate-y-0.5 hover:bg-[#F8E8C8]"
          >
            <ArrowUpRight size={17} />
          </a>

        </div>

        <div className="border-t border-dashed border-[#C7A36E] pt-3 text-center text-[7px] font-black tracking-[.2em] text-[#AA8B61]">
          JELAJAH JEPARA · DESTINATION PROPERTY
        </div>

      </div>
    </article>
  );
}

function DestinationDeckCard({
  destination,
  selected,
  collected,
  onSelect,
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative flex min-h-[66px] min-w-[178px] shrink-0 items-center gap-2.5 overflow-hidden rounded-[14px] border p-2 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:min-w-[195px] ${
        selected
          ? "border-[#F2C879] bg-[#FFF2D7] shadow-[0_0_0_3px_rgba(242,200,121,.13)]"
          : "border-white/20 bg-white/[.08] hover:border-white/45 hover:bg-white/[.13]"
      } ${
        collected && !selected
          ? "border-[#75C49A]/70"
          : ""
      }`}
    >

      <span className="relative h-[52px] w-[59px] shrink-0 overflow-hidden rounded-[9px] bg-gradient-to-br from-[#7CCBC5] to-[#075B75]">

        <img
          src={destination.image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(event) =>
            event.currentTarget.classList.add("is-broken")
          }
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <span className="absolute left-1 top-1 rounded bg-[#063A4A]/85 px-1.5 py-0.5 text-[7px] font-black text-white">
          {destination.number}
        </span>

      </span>

      <span className="min-w-0 flex-1">

        <span className={`block truncate text-[7px] font-black tracking-[.1em] ${
          selected ? "text-[#A66A36]" : "text-[#F2D49C]"
        }`}>
          {destination.categoryLabel}
        </span>

        <strong className={`mt-1 block line-clamp-2 text-[9px] font-extrabold leading-tight ${
          selected ? "text-[#063A4A]" : "text-white"
        }`}>
          {destination.name}
        </strong>

        <span className={`mt-1 block truncate text-[7px] ${
          selected ? "text-[#8F7958]" : "text-white/55"
        }`}>
          {destination.district}
        </span>

      </span>

      {collected && (
        <span className={`grid size-5 shrink-0 place-items-center rounded-full ${
          selected
            ? "bg-[#DDEEE2] text-[#397A63]"
            : "bg-[#397A63] text-white"
        }`}>
          <Check size={11} />
        </span>
      )}

      {selected && (
        <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-[#D49C4B]" />
      )}

    </button>
  );
}

export default function ExploreSection() {
  const [activeId, setActiveId] = useState("bandengan");
  const [activeFilter, setActiveFilter] = useState("all");

  const [savedIds, setSavedIds] = useState(
    () => readStoredIds(STORAGE_KEYS.saved)
  );

  const [visitedIds, setVisitedIds] = useState(
    () => readStoredIds(STORAGE_KEYS.visited)
  );

  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [lastMove, setLastMove] = useState(null);

  const rollTimer = useRef(null);

  const active = destinationById[activeId] ?? destinations[0];
  const isSaved = savedIds.includes(activeId);

  const filteredDestinations = useMemo(() => {
    if (activeFilter === "saved") {
      return destinations.filter(
        (destination) => savedIds.includes(destination.id)
      );
    }

    if (activeFilter === "all") return destinations;

    return destinations.filter(
      (destination) => destination.category === activeFilter
    );
  }, [activeFilter, savedIds]);

  const progress = Math.round(
    (visitedIds.length / destinations.length) * 100
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.saved,
        JSON.stringify(savedIds)
      );

      window.localStorage.setItem(
        STORAGE_KEYS.visited,
        JSON.stringify(visitedIds)
      );
    } catch {
      return undefined;
    }
  }, [savedIds, visitedIds]);

  useEffect(() => {
    return () => window.clearTimeout(rollTimer.current);
  }, []);

  const selectDestination = (id) => {
    if (!destinationById[id]) return;

    setActiveId(id);

    setVisitedIds((current) =>
      current.includes(id)
        ? current
        : [...current, id]
    );
  };

  const changeFilter = (filterId) => {
    setActiveFilter(filterId);

    const next =
      filterId === "saved"
        ? destinations.find((destination) =>
            savedIds.includes(destination.id)
          )
        : filterId === "all"
          ? destinations[0]
          : destinations.find(
              (destination) => destination.category === filterId
            );

    if (next) selectDestination(next.id);
  };

  const toggleSaved = () => {
    setSavedIds((current) =>
      current.includes(activeId)
        ? current.filter((id) => id !== activeId)
        : [...current, activeId]
    );
  };

  const rollDice = () => {
    if (isRolling) return;

    const movementPool =
      filteredDestinations.length > 0
        ? filteredDestinations
        : destinations;

    const currentIndex = movementPool.findIndex(
      (destination) => destination.id === activeId
    );

    const startIndex = currentIndex >= 0 ? currentIndex : 0;

    const result = Math.floor(Math.random() * 6) + 1;

    const target =
      movementPool[
        (startIndex + result) % movementPool.length
      ];

    const from = active;

    setIsRolling(true);
    setLastMove(null);

    rollTimer.current = window.setTimeout(() => {
      setDiceValue(result);
      selectDestination(target.id);
      setLastMove({
        from,
        to: target,
        steps: result,
      });
      setIsRolling(false);
    }, 950);
  };

  return (
    <section
      id="jelajah"
      className="jj-adventure relative isolate h-svh min-h-[760px] w-full overflow-hidden bg-[#075B75] text-white scroll-mt-0 max-md:h-auto max-md:min-h-[1450px]"
    >

      <MapContainer
        center={[-6.22, 110.60]}
        zoom={9}
        minZoom={8}
        maxZoom={18}
        zoomControl={false}
        scrollWheelZoom={false}
        doubleClickZoom
        className="jj-adventure__map"
      >

        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maxNativeZoom={19}
          maxZoom={19}
          attribution='Imagery &copy; <a href="https://www.esri.com/" target="_blank" rel="noreferrer">Esri</a>, Maxar, Earthstar Geographics, and the GIS User Community'
        />

        <AdventureRoutes />

        <MapCamera active={active} />

        {filteredDestinations.map((destination) => (
          <DestinationMarker
            key={destination.id}
            destination={destination}
            isActive={destination.id === activeId}
            onSelect={selectDestination}
          />
        ))}

        <MapControls />

      </MapContainer>

      <div
        className="jj-adventure__map-grade pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
      />

      <div
        className="jj-adventure__wood-frame pointer-events-none absolute inset-[7px] z-[2] rounded-[30px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid h-full w-full max-w-[1700px] grid-rows-[minmax(0,1fr)_auto] gap-3 px-5 pb-4 pt-[7.4rem] sm:px-8 sm:pt-[7.7rem] lg:px-12 max-md:min-h-[1450px] max-md:grid-rows-[auto_auto] max-md:gap-6 max-md:px-4 max-md:pb-5 max-md:pt-[7.5rem]">

        <div className="grid min-h-0 grid-cols-1 items-start gap-5 md:grid-cols-[minmax(205px,.8fr)_minmax(285px,1fr)] md:gap-4 xl:grid-cols-[minmax(245px,295px)_minmax(160px,1fr)_minmax(300px,350px)] xl:gap-6">

          <header className="min-w-0 pt-1 animate-[jj-intro-enter_.75s_cubic-bezier(.2,.8,.2,1)_both]">

            <h2 className="mt-1 font-heading text-[clamp(2.8rem,4.5vw,4.5rem)] font-black leading-[.94] tracking-[-.065em] text-white [text-wrap:balance] drop-shadow-[0_4px_16px_rgba(0,20,30,.35)]">
              Jepara,
              <span className="mt-1 block text-[#F4CA7D]">
                penuh kejutan.
              </span>
            </h2>

            <p className="mt-4 max-w-[320px] text-[11px] leading-[1.8] text-white/85 drop-shadow-md sm:text-xs">
              Lempar dadu, singgahi petak, dan kumpulkan cerita dari pesisir, kepulauan, hingga lereng Muria.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">

              <span className="rounded-full border border-white/25 bg-[#063A4A]/70 px-3 py-1.5 text-[7px] font-black tracking-wider text-white/90 backdrop-blur-md">
                16 KECAMATAN
              </span>

              <span className="rounded-full border border-white/25 bg-[#063A4A]/70 px-3 py-1.5 text-[7px] font-black tracking-wider text-white/90 backdrop-blur-md">
                {destinations.length} DESTINASI
              </span>

            </div>

            <div className="mt-4 max-w-[310px] rounded-2xl border border-white/20 bg-[#063A4A]/75 p-3.5 shadow-lg shadow-black/15 backdrop-blur-xl">

              <div className="flex items-center justify-between gap-3">

                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-xl bg-[#F2D49C] text-[#075B75]">
                    <Map size={15} />
                  </span>

                  <span className="text-[8px] font-black tracking-wide text-white">
                    PAPAN PETUALANGAN
                  </span>
                </div>

                <strong className="text-[9px] text-[#F2D49C]">
                  {visitedIds.length}/{destinations.length}
                </strong>

              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-[#65D5C5] to-[#F2C879] transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-2 text-[8px] text-white/65">
                {progress}% petak telah kamu kunjungi.
              </p>

            </div>

          </header>

          <div className="hidden min-w-0 items-end justify-center pb-3 xl:flex">
            <div className="max-w-[260px] rounded-2xl border border-white/20 bg-[#063A4A]/65 px-3.5 py-3 shadow-lg shadow-black/10 backdrop-blur-lg">

              <div className="flex items-center gap-2">

                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#F2D49C] text-[#075B75]">
                  <MapPin size={15} />
                </span>

                <div>
                  <strong className="block text-[9px] font-black text-white">
                    Petakan perjalananmu
                  </strong>

                  <p className="mt-0.5 text-[8px] leading-4 text-white/65">
                    Pilih penanda pada peta atau gunakan dadu untuk berpindah petak.
                  </p>
                </div>

              </div>

            </div>
          </div>

          <aside className="flex min-h-0 min-w-0 flex-col gap-3 md:col-start-2 md:row-start-1 xl:col-start-auto xl:row-start-auto">

            <div className="mx-auto flex min-h-0 w-full max-w-[470px] flex-1 flex-col xl:max-w-none">
              <PropertyCard
                key={active.id}
                destination={active}
                saved={isSaved}
                onSave={toggleSaved}
              />
            </div>

            <div className="mx-auto w-full max-w-[470px] xl:max-w-none">
              <DicePanel
                value={diceValue}
                isRolling={isRolling}
                lastMove={lastMove}
                onRoll={rollDice}
              />
            </div>

          </aside>

        </div>

        <footer className="relative z-10 min-w-0 self-end rounded-[25px] border border-white/20 bg-gradient-to-br from-[#063A4A]/95 to-[#053341]/95 p-3 shadow-[0_18px_45px_rgba(0,20,30,.35)] backdrop-blur-2xl sm:p-4">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

            <div className="flex items-center gap-2.5">

              <span className="grid size-8 place-items-center rounded-xl bg-[#F2D49C] text-[#075B75] shadow-inner">
                <Map size={15} />
              </span>

              <div>
                <p className="text-[7px] font-black tracking-[.18em] text-[#F2D49C] sm:text-[8px]">
                  DESTINATION PROPERTY DECK
                </p>

                <h3 className="mt-0.5 font-heading text-sm font-black tracking-tight text-white sm:text-base">
                  Kumpulkan petak perjalananmu.
                </h3>
              </div>

            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.06] px-3 py-1.5 text-[7px] font-bold text-white/70 sm:text-[8px]">
              <BookmarkCheck size={12} className="text-[#F2C879]" />
              {savedIds.length} dari {destinations.length} kartu terkumpul
            </div>

          </div>

          <div className="jj-adventure__filters mb-3 flex gap-2 overflow-x-auto pb-1">

            {filters.map((filter) => {
              const Icon = filter.icon;
              const selected = activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => changeFilter(filter.id)}
                  aria-pressed={selected}
                  className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[8px] font-extrabold transition hover:-translate-y-0.5 ${
                    selected
                      ? "border-[#F2C879] bg-gradient-to-br from-[#FFF4DC] to-[#F4DFB9] text-[#063A4A] shadow-[0_3px_12px_rgba(242,200,121,.18)]"
                      : "border-white/20 bg-white/[.04] text-white/75 hover:border-white/45 hover:bg-white/10"
                  }`}
                >
                  <Icon size={12} />
                  {filter.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => changeFilter("saved")}
              aria-pressed={activeFilter === "saved"}
              className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[8px] font-extrabold transition hover:-translate-y-0.5 ${
                activeFilter === "saved"
                  ? "border-[#F2C879] bg-gradient-to-br from-[#FFF4DC] to-[#F4DFB9] text-[#063A4A]"
                  : "border-white/20 bg-white/[.04] text-white/75 hover:border-white/45 hover:bg-white/10"
              }`}
            >
              <BookmarkCheck size={12} />
              Kartu saya
              <span className="rounded-full bg-black/10 px-1.5 py-0.5">
                {savedIds.length}
              </span>
            </button>

          </div>

          <div
            className="jj-adventure__deck flex gap-2.5 overflow-x-auto pb-1"
            aria-label="Daftar kartu destinasi"
          >

            {filteredDestinations.length > 0 ? (
              filteredDestinations.map((destination) => (
                <DestinationDeckCard
                  key={destination.id}
                  destination={destination}
                  selected={destination.id === activeId}
                  collected={savedIds.includes(destination.id)}
                  onSelect={() => selectDestination(destination.id)}
                />
              ))
            ) : (
              <div className="flex min-h-[66px] w-full flex-wrap items-center gap-3 rounded-xl border border-dashed border-white/25 px-4 py-3 text-[9px] text-white/70">

                <Bookmark size={16} className="text-[#F2C879]" />

                <span className="flex-1">
                  Belum ada kartu yang dikumpulkan. Pilih destinasi lalu ambil kartu pertamamu.
                </span>

                <button
                  type="button"
                  onClick={() => changeFilter("all")}
                  className="font-black text-[#F2C879] hover:text-white"
                >
                  Lihat semua destinasi
                </button>

              </div>
            )}

          </div>

        </footer>

      </div>
    </section>
  );
}