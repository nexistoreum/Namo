// Component ป้องกันโมเดลหาย
AFRAME.registerComponent('no-cull', {
  init() {
    this.el.addEventListener('model-loaded', () => {
      this.el.getObject3D('mesh').traverse((obj) => { obj.frustumCulled = false })
    })
  }
})

// Logic การสลับฉาก 1, 2, 3
AFRAME.registerComponent('model-click', {
  init() {
    const cameraRig = document.getElementById('cameraRig')
    const scene1 = document.getElementById('Mportal-contents')
    const scene2 = document.getElementById('Mportal-contentsL')
    const scene3 = document.getElementById('Mportal-contentsR')
    
    const p1 = document.getElementById('portalRim1')
    const p2 = document.getElementById('portalRim2')
    const p3 = document.getElementById('portalRim3')
    const p4 = document.getElementById('portalRim4')

    // ไปฉาก 2 (ซ้าย)
    p1.addEventListener('click', () => {
      scene1.setAttribute('visible', 'false')
      scene2.setAttribute('visible', 'true')
      cameraRig.setAttribute('position', '0 0 5') // ย้ายกล้องไปฉาก 2
    })

    // ไปฉาก 3 (ขวา)
    p2.addEventListener('click', () => {
      scene1.setAttribute('visible', 'false')
      scene3.setAttribute('visible', 'true')
      cameraRig.setAttribute('position', '0 0 5')// ย้ายกล้องไปฉาก 3
    })

    // กลับฉากหลัก
    const goHome = () => {
      scene1.setAttribute('visible', 'true')
      scene2.setAttribute('visible', 'false')
      scene3.setAttribute('visible', 'false')
      cameraRig.setAttribute('position', '0 0 5')
    }

    p3.addEventListener('click', goHome)
    p4.addEventListener('click', goHome)
  }
})

// ระบบเสียง
AFRAME.registerComponent('sound-manager', {
  init() {
    const audioTH = document.getElementById('audioTH')
    const audioEN = document.getElementById('audioEN')
    const btn = document.getElementById('toggleButton')
    let isEN = false

    btn.addEventListener('click', () => {
      isEN = !isEN
      btn.textContent = isEN ? 'EN' : 'TH'
      if (isEN) {
        audioTH.pause(); audioEN.play()
      } else {
        audioEN.pause(); audioTH.play()
      }
    })
  }
})
AFRAME.registerComponent('movement-boundary', {
  tick: function() {
    const pos = this.el.object3D.position;
    
    // 1. จำกัดขอบเขตพื้นที่เดินหลัก (เช่น ห้ามออกนอกสนาม)
    // สมมติพื้นที่กว้าง -15 ถึง 15 และลึก -15 ถึง 15
    if (pos.x > 15) pos.x = 15;
    if (pos.x < -15) pos.x = -15;
    if (pos.z > 15) pos.z = 15;
    if (pos.z < -15) pos.z = -15;

    // 2. ป้องกันการเดินทะลุโมเดลตรงกลาง (เช่น แท่นพิธี หรือเสา)
    // ถ้าเดินเข้าใกล้จุด 0, 0 (กลางฉาก) ในระยะ 2 เมตร ให้ดันกลับ
    const distToCenter = Math.sqrt(pos.x * pos.x + pos.z * pos.z);
    if (distToCenter < 2) {
       // คำนวณแรงดันกลับ
       const angle = Math.atan2(pos.z, pos.x);
       pos.x = Math.cos(angle) * 2;
       pos.z = Math.sin(angle) * 2;
    }
  }
});