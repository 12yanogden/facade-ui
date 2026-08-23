<script lang="ts">
	import AppStoreButtons from '$lib/components/base/app-store-buttons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>Mobile app store buttons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Mobile app store buttons"
	copyText="npx facade-ui add app-store-buttons"
	description="Free and open-source Svelte App Store, Google Play, Galaxy Store, and AppGallery buttons. Styled with Tailwind CSS."
/>

<ExampleFrame>
	<AppStoreButtons.GooglePlay />
	<AppStoreButtons.AppStore />
	<AppStoreButtons.GalaxyStore />
	<AppStoreButtons.AppGallery />
</ExampleFrame>

<InstallTabs item="app-store-buttons" />

<section class="max-w-3xl">
	<h2 id="app-store-button-examples" class="mt-10 text-lg font-semibold text-primary">
		App store button examples
	</h2>
	<p class="mt-2 text-tertiary">
		Use the compound exports (
		<code class="text-secondary">AppStoreButtons.GooglePlay</code>
		) or the unified
		<code class="text-secondary">store</code>
		prop. Sizes are
		<code class="text-secondary">md</code>
		and
		<code class="text-secondary">lg</code>. Colors are
		<code class="text-secondary">filled</code>,
		<code class="text-secondary">outline</code>, and Google Play
		<code class="text-secondary">white</code>.
	</p>
</section>

<ExampleFrame title="Google Play">
	<AppStoreButtons.GooglePlay size="md" />
	<AppStoreButtons.GooglePlay size="lg" />
	<AppStoreButtons.GooglePlayWhite size="md" />
</ExampleFrame>

<ExampleFrame title="App Store">
	<AppStoreButtons.AppStore size="md" />
	<AppStoreButtons.AppStore size="lg" />
</ExampleFrame>

<ExampleFrame title="Galaxy Store">
	<AppStoreButtons.GalaxyStore size="md" />
	<AppStoreButtons.GalaxyStore size="lg" />
</ExampleFrame>

<ExampleFrame title="AppGallery">
	<AppStoreButtons.AppGallery size="md" />
	<AppStoreButtons.AppGallery size="lg" />
</ExampleFrame>

<ExampleFrame title="Outline">
	<AppStoreButtons.GooglePlayOutline />
	<AppStoreButtons.AppStoreOutline />
	<AppStoreButtons.GalaxyStoreOutline />
	<AppStoreButtons.AppGalleryOutline />
</ExampleFrame>

<ExampleFrame title="Sizes">
	<AppStoreButtons store="google-play" size="md" />
	<AppStoreButtons store="google-play" size="lg" />
	<AppStoreButtons store="app-store" size="md" />
	<AppStoreButtons store="app-store" size="lg" />
</ExampleFrame>

<Faq
	items={[
		{
			question: 'Which stores are supported?',
			answer:
				'Google Play, App Store, Galaxy Store, and Huawei AppGallery. Pass store on AppStoreButtons or use the named compound exports.'
		},
		{
			question: 'What sizes are available?',
			answer: 'md and lg. Size only changes the badge pixel dimensions.'
		},
		{
			question: 'How do outline and white variants work?',
			answer:
				'Set color to outline or white, or use GooglePlayOutline / AppStoreOutline / GooglePlayWhite. White is Google Play only.'
		},
		{
			question: 'Are these links?',
			answer:
				'Yes. They render as anchors. Pass href to the store listing. The default href is # for docs.'
		}
	]}
/>
