<script>
	import {page} from '$app/stores'
	import {urlFor} from '$lib/utils/image'
	import bannerImage from '$lib/assets/banner.jpg'

	export let title = 'Also, adventure'
	export let description = 'RPG morsels for the picking'
	export let image = null // Sanity image source
	export let type = 'website' // category for posts, otherwise the document type

	$: cleanTitle = title.replace(/\s+/g, ' ').trim()
	$: url = $page.url.origin + $page.url.pathname
	$: imageUrl = image
		? urlFor(image).width(1200).height(630).fit('crop').url()
		: new URL(bannerImage, $page.url.origin).href
</script>

<svelte:head>
	<title>{cleanTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content={type} />
	<meta property="og:url" content={url} />
	<meta property="og:site_name" content="Also, adventure" />
	<meta property="og:locale" content="nb_NO" />
	<meta property="og:title" content={cleanTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:alt" content={cleanTitle} />

	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
