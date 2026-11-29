/* Promptica animated 3D background (Vanta WAVES, local three r134). */
(function () {
	'use strict';
	var root = document.documentElement;
	var cfg = window.prompticaBg3d || {};
	var layer = document.createElement( 'div' );
	layer.id = 'pm-bg3d';
	layer.setAttribute( 'aria-hidden', 'true' );
	document.body.insertBefore( layer, document.body.firstChild );
	root.classList.add( 'has-bg3d' );

	var reduce = window.matchMedia && matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var gl = ( function () {
		try {
			var c = document.createElement( 'canvas' );
			return !! ( window.WebGLRenderingContext && ( c.getContext( 'webgl' ) || c.getContext( 'experimental-webgl' ) ) );
		} catch ( e ) { return false; }
	}() );
	if ( reduce || ! gl || ! cfg.three || ! cfg.waves ) { return; }

	var palettes = {
		dark:  { color: 0x2a1f6b, shininess: 45 },
		light: { color: 0xb9b2ff, shininess: 60 }
	};
	var fx = null;
	var cur = null;

	function mode() { return root.classList.contains( 'dark-mode' ) ? 'dark' : 'light'; }
	function start() {
		if ( fx ) { fx.destroy(); fx = null; }
		cur = mode();
		var p = palettes[ cur ];
		fx = window.VANTA.WAVES( {
			el: layer,
			THREE: window.THREE,
			mouseControls: true,
			touchControls: false,
			gyroControls: false,
			minHeight: 200,
			minWidth: 200,
			color: p.color,
			shininess: p.shininess,
			waveHeight: 18,
			waveSpeed: 0.7,
			zoom: 0.9
		} );
		root.classList.add( 'bg3d-live' );
	}
	function load( src, cb ) {
		var s = document.createElement( 'script' );
		s.src = src; s.async = false; s.onload = cb;
		document.body.appendChild( s );
	}
	function boot() {
		load( cfg.three, function () { load( cfg.waves, start ); } );
		new MutationObserver( function () { if ( fx && mode() !== cur ) { start(); } } ).observe( root, { attributes: true, attributeFilter: [ 'class' ] } );
	}
	if ( 'requestIdleCallback' in window ) { requestIdleCallback( boot, { timeout: 1500 } ); } else { setTimeout( boot, 300 ); }
}());
