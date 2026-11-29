/* Promptica animated 3D background (Vanta FOG, local three r134). */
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
	if ( reduce || ! gl || ! cfg.three || ! cfg.fog ) { return; }

	var palettes = {
		dark:  { highlightColor: 0x8b7fff, midtoneColor: 0x3b2cb8, lowlightColor: 0x14143a, baseColor: 0x0d0d24 },
		light: { highlightColor: 0xffffff, midtoneColor: 0xd9d4ff, lowlightColor: 0x9d93ff, baseColor: 0xf3f1ff }
	};
	var fx = null;
	var cur = null;

	function mode() { return root.classList.contains( 'dark-mode' ) ? 'dark' : 'light'; }
	function start() {
		if ( fx ) { fx.destroy(); fx = null; }
		cur = mode();
		var p = palettes[ cur ];
		fx = window.VANTA.FOG( {
			el: layer,
			THREE: window.THREE,
			mouseControls: true,
			touchControls: false,
			gyroControls: false,
			minHeight: 200,
			minWidth: 200,
			highlightColor: p.highlightColor,
			midtoneColor: p.midtoneColor,
			lowlightColor: p.lowlightColor,
			baseColor: p.baseColor,
			blurFactor: 0.6,
			speed: 1.1,
			zoom: 1
		} );
		root.classList.add( 'bg3d-live' );
	}
	function load( src, cb ) {
		var s = document.createElement( 'script' );
		s.src = src; s.async = false; s.onload = cb;
		document.body.appendChild( s );
	}
	function boot() {
		load( cfg.three, function () { load( cfg.fog, start ); } );
		new MutationObserver( function () { if ( fx && mode() !== cur ) { start(); } } ).observe( root, { attributes: true, attributeFilter: [ 'class' ] } );
	}
	if ( 'requestIdleCallback' in window ) { requestIdleCallback( boot, { timeout: 1500 } ); } else { setTimeout( boot, 300 ); }
}());
