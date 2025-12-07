import { useEffect, useState } from "react";
import { getTasks, addTask, deleteTask, updateTask } from "./api";

function App() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.isCompleted).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  // 🔹 Takvim için tarih bilgileri
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth(); // 0-11
  const monthName = today.toLocaleString("tr-TR", { month: "long" });

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const jsDay = firstDayOfMonth.getDay(); // 0=Pazar, 1=Pazartesi ...
  const firstWeekdayIndex = (jsDay + 6) % 7; // Pazartesi'yi 0 yap

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekdayLabels = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];



  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error("Görevler alınırken hata:", error);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newTask = { title, description, isCompleted };

    try {
      await addTask(newTask);
      setTitle("");
      setDescription("");
      setIsCompleted(false);
      await loadTasks();
    } catch (error) {
      console.error("Görev eklenirken hata:", error);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bu görevi silmek istediğine emin misin?")) return;

    try {
      await deleteTask(id);
      await loadTasks();
    } catch (error) {
      console.error("Silme hatası:", error);
    }
  }

  async function handleToggleStatus(task) {
    const updated = {
      id: task.id,
      title: task.title,
      description: task.description,
      isCompleted: !task.isCompleted, // durumu tersine çevir
    };

    try {
      await updateTask(updated);
      await loadTasks(); // listeyi yenile
    } catch (error) {
      console.error("Güncelleme hatası:", error);
    }
  }


  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        margin: 0,
        padding: "40px 16px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #6366f1 0%, #8b5cf6 40%, #ec4899 100%)",
        fontFamily:
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          background: "rgba(255,255,255,0.97)",
          borderRadius: 24,
          padding: 24,
          boxShadow: "0 20px 40px rgba(15,23,42,0.35)",
        }}
      >
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 8,
            color: "#111827",
          }}
        >
          Görev Listesi
        </h1>

        <p style={{ marginTop: 0, marginBottom: 20, color: "#6b7280" }}>
          Günlük işlerini buradan takip et, yeni görevler ekle ve durumlarını
          güncelle.
        </p>

        {/* ---- GRID LAYOUT ---- */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 20,
            alignItems: "flex-start",
          }}
        >
          {/* ------------ SOL PANEL ------------- */}
          <div>
            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              style={{
                background: "linear-gradient(135deg,#eef2ff,#e0f2fe)",
                padding: 18,
                borderRadius: 18,
                marginBottom: 24,
              }}
            >
              {/* Başlık */}
              <label
                style={{
                  display: "block",
                  marginBottom: 12,
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                Başlık
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    marginTop: 6,
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid #c7d2fe",
                    backgroundColor: "white",
                    fontSize: 14,
                    outline: "none",
                    color: "#111827",
                    caretColor: "#111827",
                  }}
                />
              </label>

              {/* Açıklama */}
              <label
                style={{
                  display: "block",
                  marginBottom: 12,
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                Açıklama
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    marginTop: 6,
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid #c7d2fe",
                    backgroundColor: "white",
                    fontSize: 14,
                    outline: "none",
                    minHeight: 70,
                    resize: "vertical",
                    color: "#111827",
                    caretColor: "#111827",
                  }}
                />
              </label>

              {/* Checkbox */}
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 14,
                  fontWeight: 500,
                  color: "#374151",
                }}
              >
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={(e) => setIsCompleted(e.target.checked)}
                />
                Tamamlandı mı?
              </label>

              {/* Ekle Butonu */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 16px",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "white",
                  cursor: "pointer",
                  background:
                    "linear-gradient(135deg, #4f46e5, #6366f1, #ec4899)",
                  boxShadow: "0 10px 20px rgba(79,70,229,0.45)",
                }}
              >
                Görev Ekle
              </button>
            </form>

            {/* ---- TASK LIST ---- */}
            {tasks.length === 0 ? (
              <p style={{ color: "#9ca3af" }}>Henüz görev yok.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {tasks.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      padding: "12px 16px",
                      borderRadius: 16,
                      backgroundColor: "#f9fafb",
                      border: "1px solid #e5e7eb",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: 16, color: "#111827" }}>
                        {t.title}
                      </strong>
                      <p style={{ margin: 0, fontSize: 14, color: "#4b5563" }}>
                        {t.description}
                      </p>
                    </div>

                    <span
                      onClick={() => handleToggleStatus(t)}
                      style={{
                        padding: "4px 10px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 600,
                        color: "white",
                        backgroundColor: t.isCompleted
                          ? "#22c55e"
                          : "#f97316",
                        whiteSpace: "nowrap",
                        cursor: "pointer",
                      }}
                    >
                      {t.isCompleted ? "Tamamlandı" : "Bekliyor"}
                    </span>

                    <button
                      onClick={() => handleDelete(t.id)}
                      style={{
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: 999,
                        cursor: "pointer",
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      Sil
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ------------ SAĞ PANEL (İSTATİSTİKLER) ------------- */}
          <div
            style={{
              backgroundColor: "#f9fafb",
              borderRadius: 18,
              padding: 16,
              border: "1px solid #e5e7eb",
            }}
          >
            <h2
              style={{
                fontSize: 18,
                fontWeight: 600,
                marginBottom: 12,
                color: "#111827",
              }}
            >
              İstatistikler
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                fontSize: 14,
                color: "#374151",
              }}
            >
              <div>
                Toplam Görev: <strong>{totalTasks}</strong>
              </div>
              <div>
                Tamamlanan:{" "}
                <strong style={{ color: "#16a34a" }}>{completedTasks}</strong>
              </div>
              <div>
                Bekleyen:{" "}
                <strong style={{ color: "#f97316" }}>{pendingTasks}</strong>
              </div>
              <div>
                Tamamlanma Oranı:{" "}
                <strong style={{ color: "#4f46e5" }}>{completionRate}%</strong>
              </div>
            </div>

            {/* TAKVİM BURAYA GELECEK */}
            {/* TAKVİM */}
            <div style={{ marginTop: 20 }}>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  marginBottom: 8,
                  color: "#111827",
                }}
              >
                Takvim
              </h3>

              {/* Ay başlığı */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                  fontSize: 14,
                  color: "#374151",
                }}
              >
                <span style={{ textTransform: "capitalize" }}>
                  {monthName} {currentYear}
                </span>
                <span
                  style={{
                    padding: "2px 8px",
                    borderRadius: 999,
                    fontSize: 12,
                    backgroundColor: "#eef2ff",
                    color: "#4f46e5",
                  }}
                >
                  Bugün {today.getDate()}
                </span>
              </div>

              {/* Gün isimleri */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: 4,
                  marginBottom: 4,
                  fontSize: 11,
                  color: "#6b7280",
                  textAlign: "center",
                }}
              >
                {weekdayLabels.map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              {/* Günler */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: 4,
                  fontSize: 12,
                }}
              >
                {/* Boş kutular (ayın ilk günü için offset) */}
                {Array.from({ length: firstWeekdayIndex }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}

                {/* Ay günleri */}
                {daysArray.map((day) => {
                  const isToday = day === today.getDate();
                  return (
                    <div
                      key={day}
                      style={{
                        padding: "4px 0",
                        borderRadius: 999,
                        textAlign: "center",
                        backgroundColor: isToday ? "#4f46e5" : "transparent",
                        color: isToday ? "white" : "#111827",
                        fontWeight: isToday ? 600 : 400,
                      }}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}


export default App;
