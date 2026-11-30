"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/**
 * Entry / loading screen: the 3D phone book from assets/3d/phonebook-3d.html,
 * floating and turning toward the pointer. A LoadingManager drives the
 * progress bar; when everything has loaded the "Open contacts" button appears.
 */
export default function PhoneBookLoader() {
  const mountRef = useRef<HTMLDivElement>(null);
  const api = useRef<{ zoom: (f: number) => void; spin: () => void; reset: () => void } | null>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/contacts");
  }, [router]);

  useEffect(() => {
    const mount = mountRef.current!;
    const W = 3.2, H = 4.4, T = 0.7; // book size

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.6, 11);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.zoomSpeed = 0.9;
    controls.minDistance = 5;
    controls.maxDistance = 20;
    controls.screenSpacePanning = true;
    controls.rotateSpeed = 0.8;
    controls.autoRotateSpeed = 1.5;
    controls.target.set(0, 0.5, 0);
    controls.saveState();
    let interacting = false;
    controls.addEventListener("start", () => (interacting = true));

    scene.add(new THREE.HemisphereLight(0xffffff, 0x1d3f8a, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(4, 6, 8);
    key.castShadow = true;
    scene.add(key);

    // Loading manager feeds the progress bar.
    const manager = new THREE.LoadingManager();
    manager.onProgress = (_url, loaded, total) => setProgress(Math.round((loaded / total) * 100));
    manager.onLoad = () => {
      setProgress(100);
      setReady(true);
    };
    manager.onError = () => setReady(true); // never trap the user on the loader

    const book = new THREE.Group();
    scene.add(book);
    const tex = new THREE.TextureLoader(manager).load("/3d/cover.png");
    tex.colorSpace = THREE.SRGBColorSpace;
    const coverMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x0b57d0, roughness: 0.4 });
    const pages = new THREE.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 0.9 });

    const block = new THREE.Mesh(new THREE.BoxGeometry(W - 0.12, H - 0.16, T - 0.12), pages);
    block.position.x = 0.04;
    book.add(block);
    const cg = new THREE.BoxGeometry(W, H, 0.06);
    const front = new THREE.Mesh(cg, [blue, blue, blue, blue, coverMat, blue]);
    front.position.z = T / 2;
    book.add(front);
    const back = new THREE.Mesh(cg, blue);
    back.position.z = -T / 2;
    book.add(back);
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.08, H, T + 0.06), blue);
    spine.position.x = -W / 2;
    book.add(spine);

    const ringMat = new THREE.MeshStandardMaterial({ color: 0xc9d4e6, metalness: 0.8, roughness: 0.25 });
    [-1.3, 0, 1.3].forEach((y) => {
      const r = new THREE.Mesh(new THREE.TorusGeometry(T / 2 + 0.05, 0.04, 12, 32, Math.PI), ringMat);
      r.rotation.y = Math.PI / 2;
      r.rotation.z = Math.PI / 2;
      r.position.set(-W / 2 + 0.05, y, 0);
      book.add(r);
    });
    // A–Z index tabs
    [0xe9152d, 0x008575, 0xa16a00, 0x564ade].forEach((c, i) => {
      const t = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.6, 0.04),
        new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 })
      );
      t.position.set(W / 2 + 0.08, 1.4 - i * 0.8, T / 2 - 0.12 - i * 0.13);
      book.add(t);
    });
    book.rotation.set(-0.15, -0.45, 0.05);

    const zoom = (f: number) => {
      const d = camera.position.clone().sub(controls.target).multiplyScalar(f);
      if (d.length() >= controls.minDistance && d.length() <= controls.maxDistance)
        camera.position.copy(controls.target).add(d);
    };
    api.current = {
      zoom,
      spin: () => {
        controls.autoRotate = !controls.autoRotate;
        interacting = true;
      },
      reset: () => {
        controls.reset();
        controls.autoRotate = false;
        interacting = false;
        book.rotation.set(-0.15, -0.45, 0.05);
      },
    };

    let tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.6;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      const t = clock.getElapsedTime();
      if (!interacting) {
        book.rotation.y += (-0.45 + tx + Math.sin(t * 0.5) * 0.15 - book.rotation.y) * 0.05;
        book.rotation.x += (-0.15 + ty - book.rotation.x) * 0.05;
      }
      controls.update();
      book.position.y = 0.5 + Math.sin(t * 1.2) * 0.08;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      tex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
  }, []);

  return (
    <main className="loader">
      <div ref={mountRef} className="loader-canvas" />
      <div className="loader-hint">Drag to rotate · Scroll or pinch to zoom · Right-drag to pan</div>
      <div className="loader-tools">
        <button aria-label="Zoom in" onClick={() => api.current?.zoom(0.85)}>+</button>
        <button aria-label="Zoom out" onClick={() => api.current?.zoom(1 / 0.85)}>−</button>
        <button aria-label="Toggle auto-rotate" onClick={() => api.current?.spin()}>⟳</button>
        <button aria-label="Reset view" onClick={() => api.current?.reset()}>⌂</button>
      </div>
      <div className="loader-ui">
        <h1>Contacts</h1>
        <p>Every person, one calm place.</p>
        {ready ? (
          <Link className="loader-btn" href="/contacts">Open contacts</Link>
        ) : (
          <div className="loader-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Loading">
            <div style={{ width: `${progress}%` }} />
            <span>Loading… {progress}%</span>
          </div>
        )}
      </div>
    </main>
  );
}
