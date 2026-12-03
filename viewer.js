// 공용 3D 뷰어: URDF를 불러와 상자에 맞춰 보여 준다. 관절 슬라이더를 붙일 수 있다.
// 돌려주는 robot에 두 가지를 붙인다: robot.highlight(['L_thigh', ...]) · robot.onPick = linkName => {}
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import URDFLoader from './vendor/urdf/URDFLoader.js';

export function mountViewer(box, urdfUrl, { spin = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 20);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a94a6, 2.4));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(1.5, 3, 2); scene.add(sun);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotate = spin && !still; controls.autoRotateSpeed = 1.2;
  renderer.domElement.addEventListener('pointerdown', () => { controls.autoRotate = false; });

  const resize = () => {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(box);

  return new Promise((resolve, reject) => {
    const manager = new THREE.LoadingManager();
    const loader = new URDFLoader(manager);
    let robot;
    loader.load(urdfUrl, r => { robot = r; }, undefined, reject);
    manager.onLoad = () => {   // 메시까지 다 받은 뒤에 화면을 맞춘다
      robot.rotation.x = -Math.PI / 2;
      const mat = new THREE.MeshStandardMaterial({ color: 0xb8c2d1, metalness: 0.25, roughness: 0.55 });
      const hot = new THREE.MeshStandardMaterial({ color: 0xc8441b, metalness: 0.1, roughness: 0.6 });
      const meshes = [];
      robot.traverse(o => {
        if (!o.isMesh) return;
        o.material = mat;
        let p = o; while (p && !p.isURDFLink) p = p.parent;   // 메시가 속한 링크
        o.userData.link = p?.name; meshes.push(o);
      });
      robot.highlight = (names = []) => meshes.forEach(m => { m.material = names.includes(m.userData.link) ? hot : mat; });

      // 클릭(드래그 아님)한 링크 이름을 robot.onPick으로 알린다. 빈 곳이면 null.
      const ray = new THREE.Raycaster(), down = { x: 0, y: 0 };
      renderer.domElement.addEventListener('pointerdown', e => { down.x = e.clientX; down.y = e.clientY; });
      renderer.domElement.addEventListener('pointerup', e => {
        if (!robot.onPick || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 4) return;
        const r = renderer.domElement.getBoundingClientRect();
        ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
        robot.onPick(ray.intersectObjects(meshes, false)[0]?.object.userData.link ?? null);
      });

      scene.add(robot); robot.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(robot);
      const c = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3()).length();
      controls.target.copy(c);
      camera.position.copy(c).add(new THREE.Vector3(0.55, 0.25, 0.75).normalize().multiplyScalar(size * 2.0));
      box.querySelector('.msg')?.remove();
      box.prepend(renderer.domElement); resize();
      renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
      resolve(robot);
    };
    manager.onError = url => { const m = box.querySelector('.msg'); if (m) m.textContent = `3D 모델 파일을 불러오지 못했습니다: ${url}`; };
  });
}
