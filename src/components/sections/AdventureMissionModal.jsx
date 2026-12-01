import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Camera,
  CameraOff,
  CheckCircle2,
  Clock3,
  ImagePlus,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";

// Pixel art landmark

export function PixelLandmark({
  category = "coast",
  className = "",
}) {
  const palettes = {
    coast: {
      sky: "#C5F0F5",
      main: "#F2B66D",
      dark: "#89532F",
      water: "#20B8D5",
      ground: "#D7BB83",
    },
    island: {
      sky: "#C5F0F5",
      main: "#E7A65E",
      dark: "#89532F",
      water: "#078FB5",
      ground: "#E3C98F",
    },
    reef: {
      sky: "#C5F0F5",
      main: "#F18B75",
      dark: "#075B75",
      water: "#20B8D5",
      ground: "#A9D9C1",
    },
    waterfall: {
      sky: "#DDF2EB",
      main: "#79B88C",
      dark: "#426B51",
      water: "#20B8D5",
      ground: "#8CB48B",
    },
    highland: {
      sky: "#DDF2EB",
      main: "#8EAE75",
      dark: "#426B51",
      water: "#75B8C2",
      ground: "#B6C48E",
    },
    heritage: {
      sky: "#F8E6C2",
      main: "#B7774B",
      dark: "#70452F",
      water: "#D9AA6B",
      ground: "#CFB17B",
    },
  };

  const colors = palettes[category] ?? palettes.coast;

  if (category === "heritage") {
    return (
      <svg viewBox="0 0 80 80" className={className} shapeRendering="crispEdges" aria-label="Pixel art benteng">
        <rect width="80" height="80" fill={colors.sky} />
        <rect x="8" y="60" width="64" height="8" fill={colors.ground} />
        <rect x="14" y="36" width="52" height="25" fill={colors.main} />
        <rect x="10" y="29" width="12" height="32" fill={colors.dark} />
        <rect x="58" y="29" width="12" height="32" fill={colors.dark} />
        <rect x="13" y="23" width="6" height="7" fill={colors.main} />
        <rect x="61" y="23" width="6" height="7" fill={colors.main} />
        <rect x="22" y="31" width="36" height="7" fill={colors.dark} />
        <rect x="31" y="44" width="18" height="17" fill="#F8E6C2" />
        <rect x="36" y="49" width="8" height="12" fill={colors.dark} />
        <rect x="27" y="40" width="5" height="6" fill={colors.sky} />
        <rect x="48" y="40" width="5" height="6" fill={colors.sky} />
        <rect x="38" y="11" width="4" height="15" fill={colors.dark} />
        <rect x="42" y="11" width="12" height="4" fill="#E6A45E" />
        <rect x="54" y="11" width="4" height="8" fill="#E6A45E" />
      </svg>
    );
  }

  if (category === "waterfall") {
    return (
      <svg viewBox="0 0 80 80" className={className} shapeRendering="crispEdges" aria-label="Pixel art air terjun">
        <rect width="80" height="80" fill={colors.sky} />
        <rect x="6" y="21" width="15" height="23" fill={colors.dark} />
        <rect x="17" y="13" width="18" height="28" fill={colors.main} />
        <rect x="36" y="20" width="20" height="22" fill={colors.dark} />
        <rect x="55" y="27" width="19" height="18" fill={colors.main} />
        <rect x="27" y="32" width="23" height="30" fill={colors.water} />
        <rect x="33" y="38" width="5" height="18" fill="#DDF6F7" />
        <rect x="44" y="35" width="5" height="24" fill="#DDF6F7" />
        <rect x="19" y="57" width="43" height="8" fill={colors.water} />
        <rect x="9" y="64" width="62" height="5" fill={colors.ground} />
        <rect x="13" y="48" width="8" height="7" fill="#59A96A" />
        <rect x="60" y="49" width="9" height="7" fill="#59A96A" />
      </svg>
    );
  }

  if (category === "highland") {
    return (
      <svg viewBox="0 0 80 80" className={className} shapeRendering="crispEdges" aria-label="Pixel art rumah pegunungan">
        <rect width="80" height="80" fill={colors.sky} />
        <rect x="0" y="43" width="80" height="26" fill="#A8C58D" />
        <rect x="8" y="32" width="20" height="20" fill="#6E9C79" />
        <rect x="18" y="22" width="18" height="30" fill="#80A979" />
        <rect x="40" y="32" width="22" height="23" fill="#79A77D" />
        <rect x="23" y="45" width="35" height="17" fill={colors.main} />
        <rect x="18" y="40" width="45" height="7" fill={colors.dark} />
        <rect x="27" y="33" width="26" height="8" fill={colors.dark} />
        <rect x="34" y="50" width="10" height="12" fill="#F4E3BD" />
        <rect x="25" y="49" width="6" height="7" fill="#C5F0F5" />
        <rect x="47" y="49" width="6" height="7" fill="#C5F0F5" />
        <rect x="8" y="62" width="64" height="7" fill={colors.ground} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className={className} shapeRendering="crispEdges" aria-label="Pixel art pondok pesisir">
      <rect width="80" height="80" fill={colors.sky} />
      <rect x="7" y="58" width="66" height="9" fill={colors.ground} />
      <rect x="18" y="35" width="44" height="25" fill="#F6E7C6" />
      <rect x="12" y="29" width="56" height="7" fill={colors.dark} />
      <rect x="19" y="22" width="42" height="7" fill={colors.main} />
      <rect x="26" y="16" width="28" height="6" fill={colors.main} />
      <rect x="29" y="38" width="22" height="22" fill="#D59A57" />
      <rect x="35" y="45" width="10" height="15" fill={colors.dark} />
      <rect x="20" y="39" width="8" height="8" fill="#75D9E8" />
      <rect x="52" y="39" width="8" height="8" fill="#75D9E8" />
      <rect x="2" y="69" width="20" height="3" fill={colors.water} />
      <rect x="29" y="73" width="18" height="3" fill={colors.water} />
      <rect x="54" y="69" width="22" height="3" fill={colors.water} />
      <rect x="8" y="12" width="5" height="5" fill="#F2C879" />
      <rect x="66" y="10" width="5" height="5" fill="#F2C879" />
    </svg>
  );
}

// Pesan kesalahan kamera

function getCameraErrorMessage(error) {
  switch (error?.name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      return "Izin kamera ditolak. Izinkan akses kamera melalui pengaturan browser.";

    case "NotFoundError":
    case "DevicesNotFoundError":
      return "Kamera tidak ditemukan. Pastikan perangkat memiliki kamera yang aktif.";

    case "NotReadableError":
    case "TrackStartError":
      return "Kamera sedang digunakan aplikasi lain. Tutup aplikasi tersebut lalu coba kembali.";

    case "OverconstrainedError":
      return "Kamera tidak mendukung konfigurasi yang diminta.";

    case "SecurityError":
      return "Akses kamera diblokir oleh pengaturan keamanan browser.";

    default:
      return "Kamera tidak dapat diakses. Periksa izin dan koneksi perangkat.";
  }
}

function formatDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

// Modal misi destinasi

export default function AdventureMissionModal({
  destination,
  status = "LOCKED",
  submission,
  onClose,
  onSubmit,
}) {
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const cameraRequestRef = useRef(0);
  const mountedRef = useRef(false);

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");

  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState("");

  const [location, setLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState("idle");

  const [error, setError] = useState("");

  const isCompleted = status === "COMPLETED";
  const isPending = status === "PENDING";
  const isRejected = status === "REJECTED";
  const canSubmit = !isCompleted && !isPending;

  const rejectionReason =
    submission?.rejectionReason ||
    "Bukti kunjungan belum memenuhi persyaratan. Silakan kirim ulang foto yang lebih sesuai.";

  // Menghentikan kamera dan membatalkan permintaan yang masih berjalan.
  const stopCamera = useCallback(() => {
    cameraRequestRef.current += 1;

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }

    setCameraOpen(false);
    setCameraLoading(false);
  }, []);

  // Membersihkan kamera ketika modal ditutup.
  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      cameraRequestRef.current += 1;

      streamRef.current?.getTracks().forEach((track) => track.stop());

      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      }
    };
  }, []);

  // Membuat pratinjau foto.
  useEffect(() => {
    if (!photo) {
      setPreview("");
      return undefined;
    }

    const objectUrl = URL.createObjectURL(photo);

    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [photo]);

  // Menghubungkan stream kamera ke elemen video.
  useEffect(() => {
    if (!cameraOpen || !streamRef.current || !videoRef.current) {
      return;
    }

    const video = videoRef.current;

    video.srcObject = streamRef.current;

    video.play().catch(() => {
      if (mountedRef.current) {
        setCameraError("Tampilan kamera gagal dimulai. Coba kembali.");
      }
    });
  }, [cameraOpen]);

  // Mengatur perilaku modal.
  const handleClose = useCallback(() => {
    stopCamera();
    onClose();
  }, [onClose, stopCamera]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClose]);

  // Membuka kamera perangkat.
  const startCamera = async () => {
    setCameraError("");
    setError("");

    if (!canSubmit) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        "Browser tidak mendukung akses kamera langsung. Gunakan browser terbaru atau pilih foto dari galeri.",
      );
      return;
    }

    if (!window.isSecureContext) {
      setCameraError(
        "Akses kamera membutuhkan HTTPS atau localhost. Jalankan aplikasi melalui localhost saat pengembangan.",
      );
      return;
    }

    stopCamera();

    const requestId = cameraRequestRef.current + 1;
    cameraRequestRef.current = requestId;

    setCameraLoading(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "user" },
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
      });

      if (
        !mountedRef.current ||
        requestId !== cameraRequestRef.current
      ) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;

      setCameraOpen(true);
      setCameraLoading(false);
    } catch (cameraException) {
      if (
        !mountedRef.current ||
        requestId !== cameraRequestRef.current
      ) {
        return;
      }

      setCameraLoading(false);
      setCameraOpen(false);
      setCameraError(getCameraErrorMessage(cameraException));
    }
  };

  // Mengambil foto dari kamera langsung.
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !video.videoWidth || !video.videoHeight) {
      setCameraError("Kamera belum siap. Tunggu beberapa saat lalu coba lagi.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setCameraError("Gagal memproses gambar dari kamera.");
      return;
    }

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height,
    );

    canvas.toBlob(
      (blob) => {
        if (!mountedRef.current) return;

        if (!blob) {
          setCameraError("Foto gagal diambil. Silakan coba lagi.");
          return;
        }

        const capturedFile = new File(
          [blob],
          `jejak-jelajah-${Date.now()}.jpg`,
          {
            type: "image/jpeg",
            lastModified: Date.now(),
          },
        );

        setPhoto(capturedFile);
        setCameraError("");
        setError("");

        stopCamera();
      },
      "image/jpeg",
      0.9,
    );
  };

  // Memilih foto dari galeri.
  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("File yang dipilih harus berupa gambar.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Ukuran foto maksimal 10 MB.");
      event.target.value = "";
      return;
    }

    stopCamera();

    setPhoto(file);
    setError("");
    setCameraError("");
  };

  // Mengganti foto yang sudah dipilih.
  const retakePhoto = () => {
    setPhoto(null);
    setCameraError("");
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    startCamera();
  };

  // Mengambil lokasi perangkat.
  const handleLocation = () => {
    if (!canSubmit) return;

    if (!navigator.geolocation) {
      setLocationStatus("error");
      setError("Browser tidak mendukung fitur lokasi.");
      return;
    }

    if (!window.isSecureContext) {
      setLocationStatus("error");
      setError("GPS membutuhkan HTTPS atau localhost.");
      return;
    }

    setLocationStatus("loading");
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!mountedRef.current) return;

        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });

        setLocationStatus("ready");
      },
      (geoError) => {
        if (!mountedRef.current) return;

        setLocationStatus("error");

        if (geoError.code === geoError.PERMISSION_DENIED) {
          setError("Izin lokasi ditolak. Aktifkan izin lokasi browser.");
        } else if (geoError.code === geoError.TIMEOUT) {
          setError("Pencarian lokasi melewati batas waktu. Coba kembali.");
        } else {
          setError("Lokasi tidak berhasil diakses. Coba kembali.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 0,
      },
    );
  };

  // Mengirim pengajuan misi.
  const handleSubmit = () => {
    if (!canSubmit) return;

    if (!photo) {
      setError("Ambil foto atau pilih foto dari galeri terlebih dahulu.");
      return;
    }

    if (typeof onSubmit !== "function") {
      setError("Pengajuan belum dapat diproses. Silakan coba kembali.");
      return;
    }

    onSubmit({
      photoFile: photo,
      location,
      submittedAt: new Date().toISOString(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[9999] grid place-items-center overflow-y-auto bg-[#031B24]/80 p-3 backdrop-blur-md sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="jj-mission-title"
        className="my-auto w-full max-w-[540px] overflow-hidden rounded-[23px] border-[5px] border-[#075B75] bg-[#FFF4E2] text-[#183B45] shadow-[0_0_0_3px_#F2C879,0_25px_80px_rgba(0,20,30,.5)]"
      >
        <header className="flex items-center justify-between border-b-2 border-dashed border-[#D9C49D] bg-[#F8E8C8] px-4 py-3">
          <span className="text-[8px] font-black tracking-[.16em] text-[#075B75] sm:text-[9px]">
            JEJAK JELAJAH · ADVENTURE QUEST
          </span>

          <button
            type="button"
            onClick={handleClose}
            className="grid size-8 place-items-center rounded-lg border border-[#075B75]/20 text-[#075B75] transition hover:bg-white"
            aria-label="Tutup misi"
          >
            <X size={17} />
          </button>
        </header>

        <div className="flex items-center gap-4 bg-gradient-to-br from-[#075B75] to-[#078FB5] px-4 py-5 text-white sm:px-5">
          <div className="relative grid size-[86px] shrink-0 place-items-center rounded-xl border-[3px] border-[#F2C879] bg-[#FFF4E2] shadow-[4px_4px_0_rgba(3,42,53,.4)]">
            <PixelLandmark
              category={destination.category}
              className="size-[70px] [image-rendering:pixelated]"
            />

            <span className="absolute -right-1 -top-2 text-lg text-[#F2C879]">
              ✦
            </span>
          </div>

          <div className="min-w-0">
            <span className="text-[8px] font-black tracking-[.18em] text-[#F2D49C]">
              DESTINATION MISSION
            </span>

            <h2
              id="jj-mission-title"
              className="mt-1.5 font-heading text-[25px] font-black leading-[1.05] sm:text-[30px]"
            >
              {destination.name}
            </h2>

            <p className="mt-1.5 text-[10px] text-white/75">
              {destination.district}, Jepara
            </p>
          </div>
        </div>

        <div className="max-h-[calc(92svh-190px)] space-y-3 overflow-y-auto p-3.5 sm:p-4">
          <section className="rounded-xl border border-[#E8D7B8] bg-[#FFFAF0] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[8px] font-black tracking-[.13em] text-[#8A6940]">
                01 / TANTANGAN JELAJAH
              </span>

              <span className="rounded-md border border-[#B5DCD7] bg-[#E3F5EF] px-2 py-1 text-[7px] font-black text-[#287568]">
                MISSION
              </span>
            </div>

            <p className="mt-2.5 text-[11px] font-extrabold leading-[1.7] text-[#183B45] sm:text-xs">
              {destination.mission}
            </p>

            <p className="mt-1.5 text-[9px] leading-relaxed text-[#7D827A]">
              Selesaikan tantangan dan dokumentasikan pengalamanmu di lokasi.
            </p>
          </section>

          {isRejected && (
            <section
              role="alert"
              className="rounded-xl border border-[#F3B6A8] bg-[#FFF0EC] p-3.5"
            >
              <div className="flex items-start gap-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F8D8D0] text-[#A54232]">
                  <AlertCircle size={17} />
                </span>

                <div className="min-w-0 flex-1">
                  <strong className="block text-[10px] font-black text-[#A54232]">
                    Bukti kunjungan belum disetujui
                  </strong>

                  <p className="mt-1.5 text-[9px] leading-[1.7] text-[#A65A4D]">
                    {rejectionReason}
                  </p>

                  {submission?.submittedAt && (
                    <p className="mt-2 text-[8px] font-semibold text-[#B4776C]">
                      Pengajuan sebelumnya: {formatDate(submission.submittedAt)}
                    </p>
                  )}

                  <p className="mt-2 border-t border-[#EBC7BE] pt-2 text-[8px] leading-relaxed text-[#A65A4D]">
                    Perbaiki bukti sesuai alasan di atas, kemudian ambil foto baru
                    atau pilih foto lain untuk mengajukan ulang misi ini.
                  </p>
                </div>
              </div>
            </section>
          )}

          <section className="rounded-xl border border-[#D9E5D9] bg-[#F6FAF1] p-3.5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <span className="text-[8px] font-black tracking-[.13em] text-[#8A6940]">
                  02 / BUKTI PERJALANAN
                </span>

                <h3 className="mt-1 font-heading text-base font-black text-[#183B45]">
                  {isRejected
                    ? "Perbaiki bukti perjalanan."
                    : isPending
                      ? "Bukti sedang menunggu pemeriksaan."
                      : isCompleted
                        ? "Dokumentasi misi selesai."
                        : "Abadikan momenmu."}
                </h3>
              </div>

              <Camera size={20} className="text-[#075B75]" />
            </div>

            {cameraOpen ? (
              <div className="relative overflow-hidden rounded-xl border-[3px] border-[#F2C879] bg-[#102D35] shadow-[4px_4px_0_#B9D3C7]">
                <div className="relative aspect-[4/3] w-full">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="pointer-events-none absolute inset-0 border-[16px] border-white/5" />

                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-red-600/90 px-2.5 py-1.5 text-[8px] font-black tracking-wider text-white">
                    <span className="size-1.5 animate-pulse rounded-full bg-white" />
                    LIVE CAMERA
                  </span>

                  <span className="absolute bottom-3 left-0 right-0 text-center text-[9px] font-bold text-white drop-shadow-lg">
                    Posisikan dirimu di dalam bingkai
                  </span>
                </div>

                <div className="flex items-center justify-center gap-4 bg-[#063A4A] p-3">
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                    aria-label="Matikan kamera"
                  >
                    <CameraOff size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="grid size-[58px] place-items-center rounded-full border-[5px] border-white bg-[#F2C879] text-[#075B75] shadow-[0_0_0_4px_rgba(242,200,121,.3)] transition hover:scale-105 active:scale-95"
                    aria-label="Ambil foto"
                  >
                    <Camera size={23} />
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                    aria-label="Pilih foto dari galeri"
                  >
                    <ImagePlus size={17} />
                  </button>
                </div>
              </div>
            ) : preview ? (
              <div className="relative h-[230px] overflow-hidden rounded-xl border-[3px] border-[#F2C879] bg-[#DDE8DE] shadow-[4px_4px_0_#B9D3C7]">
                <img
                  src={preview}
                  alt="Pratinjau foto misi"
                  className="h-full w-full object-cover"
                />

                <span className="absolute left-2.5 top-2.5 rounded-full bg-[#397A63]/90 px-2.5 py-1.5 text-[8px] font-black text-white">
                  FOTO SIAP
                </span>

                {canSubmit && (
                  <button
                    type="button"
                    onClick={retakePhoto}
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#063A4A]/90 px-3 py-2 text-[9px] font-black text-white transition hover:bg-[#087E9D]"
                  >
                    <RefreshCw size={12} />
                    Ulangi foto
                  </button>
                )}
              </div>
            ) : (
              <div className="flex min-h-[175px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#91C5BD] bg-white/70 p-4 text-center">
                <span className="grid size-12 place-items-center rounded-xl border-2 border-[#F2C879] bg-[#FFF0CE] text-[#075B75] shadow-[3px_3px_0_#D8B979]">
                  {isPending ? (
                    <Clock3 size={24} />
                  ) : isCompleted ? (
                    <CheckCircle2 size={24} />
                  ) : (
                    <Camera size={24} />
                  )}
                </span>

                <strong className="text-[10px] font-black text-[#183B45]">
                  {isPending
                    ? "Bukti telah diajukan"
                    : isCompleted
                      ? "Misi telah diselesaikan"
                      : isRejected
                        ? "Unggah foto pengganti"
                        : "Siap mengabadikan perjalanan?"}
                </strong>

                <small className="max-w-[250px] text-[9px] leading-relaxed text-[#78847D]">
                  {isPending
                    ? "Pengajuan sedang menunggu hasil verifikasi."
                    : isCompleted
                      ? "Destinasi ini telah memiliki stempel terverifikasi."
                      : isRejected
                        ? "Ambil foto baru yang memperlihatkan lokasi dan sesuai dengan persyaratan misi."
                        : "Aktifkan kamera untuk mengambil foto langsung atau pilih foto dari galeri."}
                </small>

                {canSubmit && (
                  <>
                    <button
                      type="button"
                      onClick={startCamera}
                      disabled={cameraLoading}
                      className="mt-2 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#075B75] px-4 text-[9px] font-black text-white shadow-[3px_3px_0_#043E52] transition hover:translate-y-0.5 hover:shadow-[1px_1px_0_#043E52] disabled:opacity-50"
                    >
                      <Camera size={15} />
                      {cameraLoading
                        ? "Membuka kamera..."
                        : "AKTIFKAN KAMERA"}
                    </button>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 py-1 text-[9px] font-black text-[#075B75] transition hover:text-[#078FB5]"
                    >
                      <ImagePlus size={13} />
                      Pilih dari galeri
                    </button>
                  </>
                )}
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              disabled={!canSubmit}
              onChange={handlePhotoChange}
            />

            <canvas ref={canvasRef} className="hidden" />

            {cameraLoading && (
              <p className="mt-2 text-center text-[9px] font-bold text-[#075B75]">
                Meminta izin akses kamera...
              </p>
            )}

            {cameraError && canSubmit && (
              <div className="mt-3 rounded-lg border border-[#F3B6A8] bg-[#FFF0EC] p-3">
                <p className="text-[9px] leading-relaxed text-[#A54232]">
                  {cameraError}
                </p>

                <button
                  type="button"
                  onClick={startCamera}
                  disabled={cameraLoading}
                  className="mt-2 text-[9px] font-black text-[#A54232] underline disabled:opacity-50"
                >
                  Coba buka kamera kembali
                </button>
              </div>
            )}

            {photo && (
              <p className="mt-2 break-all text-[8px] leading-relaxed text-[#52745D]">
                Foto dipilih: {photo.name}
              </p>
            )}

            <p className="mt-2 text-[8px] leading-relaxed text-[#7D827A]">
              Format gambar maksimal 10 MB. Pastikan foto sesuai dengan misi destinasi.
            </p>
          </section>

          <section className="flex flex-col gap-3 rounded-xl border border-[#D9E5D9] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <span className="text-[8px] font-black tracking-[.13em] text-[#8A6940]">
                03 / LOKASI KUNJUNGAN
              </span>

              <strong className="mt-1 block text-[10px] font-black text-[#183B45]">
                {locationStatus === "ready"
                  ? "Lokasi berhasil diambil"
                  : "Aktifkan GPS saat berada di lokasi"}
              </strong>

              <small className="mt-1 block text-[8px] leading-relaxed text-[#7D827A]">
                {location
                  ? `Akurasi perangkat sekitar ${Math.round(location.accuracy)} meter.`
                  : submission?.gpsCaptured
                    ? "Pengajuan sebelumnya menyertakan informasi GPS."
                    : "Lokasi menjadi informasi pendukung bukti kunjungan."}
              </small>
            </div>

            {canSubmit && (
              <button
                type="button"
                onClick={handleLocation}
                disabled={locationStatus === "loading"}
                className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#E4F3F0] px-3 text-[8px] font-black text-[#075B75] transition hover:bg-[#CDE9E4] disabled:opacity-50"
              >
                <MapPin size={13} />

                {locationStatus === "loading"
                  ? "Mencari..."
                  : locationStatus === "ready"
                    ? "Ambil ulang"
                    : "Check-in GPS"}
              </button>
            )}
          </section>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-[#F3B6A8] bg-[#FFF0EC] px-3 py-2.5 text-[9px] leading-relaxed text-[#A54232]"
            >
              {error}
            </p>
          )}

          {isPending && (
            <div className="flex items-center gap-3 rounded-xl border border-[#EBD69F] bg-[#FFF7DF] p-3 text-[#8B6624]">
              <Clock3 size={19} className="shrink-0" />

              <div>
                <strong className="block text-[10px] font-black">
                  Pengajuan menunggu verifikasi
                </strong>

                <small className="mt-1 block text-[8px] leading-relaxed">
                  {submission?.submittedAt
                    ? `Pengajuan dibuat ${formatDate(submission.submittedAt)}.`
                    : "Bukti kunjungan telah diajukan."}
                  {" "}Status ini masih berupa simulasi penyimpanan browser.
                </small>
              </div>
            </div>
          )}

          {isCompleted && (
            <div className="flex items-center gap-3 rounded-xl border border-[#A9D9B7] bg-[#EAF8EC] p-3 text-[#31794A]">
              <ShieldCheck size={19} className="shrink-0" />

              <div>
                <strong className="block text-[10px] font-black">
                  Misi telah terverifikasi
                </strong>

                <small className="mt-1 block text-[8px] leading-relaxed">
                  Stempel destinasi sudah masuk ke paspormu.
                  {submission?.verifiedAt
                    ? ` Diverifikasi ${formatDate(submission.verifiedAt)}.`
                    : ""}
                </small>
              </div>
            </div>
          )}

          <div className="flex items-start gap-2 text-[8px] leading-relaxed text-[#7A827B]">
            <ShieldCheck size={14} className="mt-0.5 shrink-0" />
            Foto dan lokasi saat ini hanya digunakan untuk simulasi antarmuka.
            Pengunggahan ke server belum diaktifkan.
          </div>
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-[#E8D7B8] bg-[#FCF2DF] px-3.5 py-3.5 sm:px-4">
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg border border-[#D8C6A7] px-3 text-[9px] font-black text-[#6D705F] transition hover:bg-white"
          >
            Kembali
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit || !photo}
            className="inline-flex min-h-10 flex-[1.4] items-center justify-center gap-2 rounded-lg border-2 border-[#043E52] bg-[#075B75] px-3 text-[9px] font-black text-white shadow-[3px_3px_0_#043E52] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#043E52] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
          >
            {isCompleted ? (
              <>
                <CheckCircle2 size={15} />
                Misi selesai
              </>
            ) : isPending ? (
              <>
                <Clock3 size={15} />
                Menunggu verifikasi
              </>
            ) : isRejected ? (
              <>
                <RefreshCw size={14} />
                Kirim ulang bukti
              </>
            ) : (
              <>
                <Upload size={14} />
                Simpan pengajuan
              </>
            )}
          </button>
        </footer>
      </section>
    </div>
  );
}