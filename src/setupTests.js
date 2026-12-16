// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Provide a basic mock for IntersectionObserver (used by framer-motion) in the
// jsdom test environment which doesn't implement it by default.
if (typeof window !== 'undefined' && typeof window.IntersectionObserver === 'undefined') {
	class IntersectionObserverMock {
		constructor() {}
		observe() {}
		unobserve() {}
		disconnect() {}
		takeRecords() { return []; }
	}
	window.IntersectionObserver = IntersectionObserverMock;
}

if (typeof window !== 'undefined' && typeof window.ResizeObserver === 'undefined') {
	class ResizeObserverMock {
		observe() {}
		unobserve() {}
		disconnect() {}
	}
	window.ResizeObserver = ResizeObserverMock;
}

// Mock Three.js ESM bundle in Jest (JSDOM has no WebGL context)
jest.mock('three', () => {
	const noop = () => {};
	class Color { setHSL() { return this; } copy() { return this; } setHex() { return this; } }
	class Vec3 { set() { return this; } }
	class Obj3D {
		constructor() { this.position = new Vec3(); this.rotation = new Vec3(); }
		add = noop;
	}
	return {
		Color,
		DoubleSide: 2,
		SRGBColorSpace: 'srgb',
		ACESFilmicToneMapping: 4,
		MathUtils: { clamp: (v, min, max) => Math.min(max, Math.max(min, v)) },
		WebGLRenderer: class {
			constructor() { this.domElement = globalThis.document.createElement('canvas'); this.capabilities = { getMaxAnisotropy: () => 4 }; }
			setPixelRatio = noop; setSize = noop; render = noop; dispose = noop;
		},
		Scene: class extends Obj3D {},
		PerspectiveCamera: class extends Obj3D { updateProjectionMatrix = noop; },
		Group: class extends Obj3D {},
		PlaneGeometry: class {
			constructor() {
				this.attributes = {
					position: { count: 0, setZ: noop },
					uv: { getX: () => 0, getY: () => 0 },
				};
			}
			getIndex() { return null; } setIndex = noop; computeVertexNormals = noop; dispose = noop;
		},
		BufferGeometry: class { setAttribute = noop; dispose = noop; },
		Float32BufferAttribute: class {},
		RingGeometry: class { dispose = noop; },
		Texture: class { dispose = noop; },
		MeshStandardMaterial: class { constructor() { this.color = new Color(); } dispose = noop; },
		MeshBasicMaterial: class { constructor() { this.color = new Color(); } dispose = noop; },
		PointsMaterial: class { dispose = noop; },
		Mesh: class extends Obj3D { constructor(g, m) { super(); this.geometry = g; this.material = m; } },
		Points: class extends Obj3D { constructor(g, m) { super(); this.geometry = g; this.material = m; } },
		AmbientLight: class extends Obj3D {},
		DirectionalLight: class extends Obj3D { constructor() { super(); this.color = new Color(); } },
		Clock: class { getDelta() { return 0.016; } get elapsedTime() { return 0; } },
	};
});
