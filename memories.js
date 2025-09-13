const memories = {
    1: {
      title: "ini yang lagi ulang tahun nihh",
      text: "ini kamu cantik bgt yalil cabang ciamiz vibe abis pulang umroh wkwk",
      date: "cepina",
      icon: "🧏🏻‍♀💅🏻",
      photo: "public/1.jpg",
    },
    2: {
      title: "recap ulang kita jadian",
      text: "ini kita pas abis shoping nih. terus beli bungaaa absitu mampir deh ke apsari",
      date: "Setiap hari bersamamu",
      icon: "💕",
      photo: "public/2.jpg",
    },
    3: {
      title: "Couple Matrice!!!",
      text: "kayak ngga kerasa ya kita udah jadi kating aja. dulu pas kader tu rasanya lamaa dan capek bgt. untung kita selalu bareng yey.",
      date: "MATRICEE",
      icon: "👩🏻‍🔧🧑🏻‍🔧⚙️🔩",
      photo: "public/3.jpg",
    },
    4: {
      title: "Perayaan Kecil Kita",
      text: "ini pas kita Road Trip terus piknik. ini seru bgt, kita main bareng. kapan kapan lagi yah. agendakan!.",
      date: "Momen-momen kecil",
      icon: "🎉",
      photo: "public/4.jpg",
    },
    5: {
      title: "Jalan-jalan Bareng",
      text: "Pas awal ketemu keluarga kamu aku deg degan bgt karna ramean atau ngga nyambung. dan ternyataa asik juga nih yadi's family. makasi ya sayang udah diajak main sama keluarga km aku seneng bisa kenal ama keluarga kamu.",
      date: "ikut keluarga orang maen ehehe",
      icon: "🌸",
      photo: "public/5.jpg",
    },
    6: {
      title: "pacarku yang cantik dan lusyu",
      text: "iiii lusyunyaahhh. bisa nyambung gtu warnanya. geulis pisan si teteh.",
      date: "pacar aing niehh",
      icon: "💖",
      photo: "public/6.jpg",
    },
  }
  
  function openMemory(memoryId) {
    const memory = memories[memoryId]
    if (memory) {
      const modalPhoto = document.getElementById("modalPhoto")
  
      modalPhoto.src = memory.photo
      modalPhoto.alt = memory.title
  
      document.getElementById("memoryTitle").textContent = memory.title
      document.getElementById("memoryText").textContent = memory.text
      document.getElementById("memoryDate").textContent = memory.date
      document.getElementById("memoryModal").style.display = "block"
  
      // Play background music if not already playing
      const music = document.getElementById("backgroundMusic")
      if (music.paused) {
        music.play().catch((e) => console.log("Audio play failed:", e))
      }
    }
  }
  
  function closeMemory() {
    document.getElementById("memoryModal").style.display = "none"
  }
  
  function exitWebsite() {
    document.getElementById("exitModal").style.display = "block"
  }
  
  
  // Close modal when clicking outside
  window.onclick = (event) => {
    const memoryModal = document.getElementById("memoryModal")
    const exitModal = document.getElementById("exitModal")
  
    if (event.target === memoryModal) {
      closeMemory()
    }
    if (event.target === exitModal) {
      cancelExit()
    }
  }
  
  // Auto-play background music when page loads
  document.addEventListener("DOMContentLoaded", () => {
    const music = document.getElementById("backgroundMusic")
    music.play().catch((e) => {
      console.log("Autoplay blocked, music will play on user interaction")
    })
  })
  