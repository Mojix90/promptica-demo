/* Promptica: decorative kashida (U+0640) on Persian headings. Opt out per element with .no-kashida */
( function () {
	'use strict';
	var NJ = 'اآأإدذرزژوؤءة';
	var AR = /[\u0620-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC\u06C0]/;
	var K = '\u0640\u0640';
	function word( w ) {
		if ( w.indexOf( '\u0640' ) > -1 ) { return w; }
		var c = Array.from( w ), n = 0, i;
		for ( i = 0; i < c.length; i++ ) { if ( AR.test( c[ i ] ) ) { n++; } }
		if ( n < 3 ) { return w; }
		for ( i = c.length - 2; i >= 0; i-- ) {
			if ( AR.test( c[ i ] ) && NJ.indexOf( c[ i ] ) < 0 && AR.test( c[ i + 1 ] ) && c[ i + 1 ] !== 'ء' ) {
				c.splice( i + 1, 0, K );
				return c.join( '' );
			}
		}
		return w;
	}
	function part( s ) { return s.split( '\u200c' ).map( function ( p, j, a ) { return j === a.length - 1 ? word( p ) : p; } ).join( '\u200c' ); }
	function text( s ) { return s.replace( /[^\s\u060C\u061B\u061F.,:!?()«»"'\-–—\/]+/g, part ); }
	var hs = document.querySelectorAll( 'h1,h2,h3,.section-kicker,.eyebrow' );
	Array.prototype.forEach.call( hs, function ( h ) {
		if ( h.closest( '.no-kashida,[dir="ltr"],code,pre,input,textarea' ) ) { return; }
		if ( h.textContent.indexOf( '\u0640' ) > -1 ) { return; }
		if ( ! h.getAttribute( 'aria-label' ) && ! h.querySelector( 'img,svg' ) ) { h.setAttribute( 'aria-label', h.textContent.trim() ); }
		var w = document.createTreeWalker( h, NodeFilter.SHOW_TEXT, null ), t;
		while ( ( t = w.nextNode() ) ) { if ( AR.test( t.nodeValue ) ) { t.nodeValue = text( t.nodeValue ); } }
	} );
}() );
