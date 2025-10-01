import * as $ from 'svelte/internal/server';

export default function _unknown_($$renderer, $$props) {
	let name = $$props['name'];

	function handleClick() {
		alert(`Hello ${name}!`);
	}

	$$renderer.push(`<h1>Hello ${$.escape(name)}!</h1>`);
	$.bind_props($$props, { name });
}