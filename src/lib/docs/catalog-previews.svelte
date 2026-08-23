<script lang="ts">
	import AppStoreButtons from '$lib/components/base/app-store-buttons';
	import { Avatar } from '$lib/components/base/avatar';
	import { Badge, BadgeGroup } from '$lib/components/base/badges';
	import ButtonGroup from '$lib/components/base/button-group';
	import { Button } from '$lib/components/base/buttons';
	import { ButtonUtility } from '$lib/components/base/button-utility';
	import { Checkbox } from '$lib/components/base/checkbox';
	import Dropdown from '$lib/components/base/dropdown';
	import { FileUploadTrigger } from '$lib/components/base/file-upload-trigger';
	import { Label } from '$lib/components/base/form';
	import { Input } from '$lib/components/base/input';
	import { PinInput } from '$lib/components/base/pin-input';
	import { ProgressBar } from '$lib/components/base/progress-indicators';
	import { RadioButton, RadioGroup } from '$lib/components/base/radio-buttons';
	import { Select } from '$lib/components/base/select';
	import { Slider } from '$lib/components/base/slider';
	import { SocialButton } from '$lib/components/base/social-buttons';
	import Tag from '$lib/components/base/tags';
	import { Textarea } from '$lib/components/base/textarea';
	import { Toggle } from '$lib/components/base/toggle';
	import { Tooltip } from '$lib/components/base/tooltip';
	import { Dot } from '$lib/components/foundations/dot-icon';
	import { FeaturedIcon } from '$lib/components/foundations/featured-icon';
	import { CursorIcon } from '$lib/components/foundations/integration-icons';
	import { UntitledLogoMinimal } from '$lib/components/foundations/logo';
	import { VisaIcon } from '$lib/components/foundations/payment-icons';
	import { PlayButtonIcon } from '$lib/components/foundations/play-button-icon';
	import { RatingBadge } from '$lib/components/foundations/rating-badge';
	import { RatingStars } from '$lib/components/foundations/rating-stars';
	import { Google } from '$lib/components/foundations/social-icons';
	import { HelpCircle, Mail01, PlaceholderIcon, Settings01 } from '$lib/icons';

	let { id }: { id: string } = $props();

	let checked = $state(true);
	let radio = $state('email');
	let slider = $state(60);
	let pin = $state('1234');
	let group = $state<string | undefined>('text');
	let selectValue = $state('design');
</script>

{#if id === 'avatars'}
	<div class="flex items-center -space-x-2">
		<Avatar
			size="md"
			src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80"
			alt="Olivia Rhye"
		/>
		<Avatar size="md" initials="OR" alt="Olivia Rhye" />
		<Avatar size="md" alt="User" />
	</div>
{:else if id === 'badge-groups'}
	<BadgeGroup addonText="New" color="brand">Just launched</BadgeGroup>
{:else if id === 'badges'}
	<div class="flex flex-wrap items-center justify-center gap-2">
		<Badge color="brand">Brand</Badge>
		<Badge color="success" type="pill-color">Success</Badge>
		<Badge color="gray" type="modern">Modern</Badge>
	</div>
{:else if id === 'button-groups'}
	<ButtonGroup size="sm" bind:value={group}>
		<ButtonGroup.Item value="text">Text</ButtonGroup.Item>
		<ButtonGroup.Item value="image">Image</ButtonGroup.Item>
	</ButtonGroup>
{:else if id === 'buttons'}
	<div class="flex flex-wrap items-center justify-center gap-2">
		<Button size="sm">Button</Button>
		<Button size="sm" color="secondary">Secondary</Button>
	</div>
{:else if id === 'checkboxes'}
	<Checkbox bind:checked label="Remember me" />
{:else if id === 'dropdowns'}
	<Dropdown.Root>
		<Dropdown.DotsButton />
		<Dropdown.Popover class="w-40">
			<Dropdown.Menu>
				<Dropdown.Item>Edit</Dropdown.Item>
				<Dropdown.Item>Duplicate</Dropdown.Item>
			</Dropdown.Menu>
		</Dropdown.Popover>
	</Dropdown.Root>
{:else if id === 'featured-icons'}
	<FeaturedIcon icon={PlaceholderIcon} size="md" color="brand" theme="light" />
{:else if id === 'app-store-buttons'}
	<div class="flex flex-wrap items-center justify-center gap-2">
		<AppStoreButtons.AppStore size="md" />
		<AppStoreButtons.GooglePlay size="md" />
	</div>
{:else if id === 'inputs'}
	<div class="w-48">
		<Input size="sm" placeholder="karen.d@example.net" icon={Mail01} />
	</div>
{:else if id === 'progress-indicators'}
	<div class="w-40">
		<ProgressBar value={40} />
	</div>
{:else if id === 'radio-buttons'}
	<RadioGroup bind:value={radio} size="sm">
		<RadioButton value="email" label="Email" />
		<RadioButton value="sms" label="SMS" />
	</RadioGroup>
{:else if id === 'rating-badge-and-stars'}
	<RatingBadge theme="light" rating={5} />
{:else if id === 'select'}
	<div class="w-40">
		<Select
			size="sm"
			bind:value={selectValue}
			placeholder="Team"
			items={[
				{ id: 'design', label: 'Design' },
				{ id: 'eng', label: 'Engineering' }
			]}
		/>
	</div>
{:else if id === 'multi-select'}
	<div class="flex flex-wrap gap-1">
		<Badge type="modern" color="gray">Design</Badge>
		<Badge type="modern" color="gray">Eng</Badge>
	</div>
{:else if id === 'sliders'}
	<div class="w-40">
		<Slider bind:value={slider} />
	</div>
{:else if id === 'social-buttons'}
	<SocialButton social="google">Sign in with Google</SocialButton>
{:else if id === 'tags'}
	<Tag.Group label="Catalog tags" size="sm">
		<Tag.List>
			<Tag>Design</Tag>
			<Tag>Label</Tag>
		</Tag.List>
	</Tag.Group>
{:else if id === 'textareas'}
	<div class="w-48">
		<Textarea size="sm" placeholder="Enter a description..." rows={2} />
	</div>
{:else if id === 'toggles'}
	<Toggle bind:checked size="sm" />
{:else if id === 'tooltips'}
	<Tooltip title="This is a tooltip">
		<HelpCircle class="size-5 text-fg-quaternary" />
	</Tooltip>
{:else if id === 'utility-buttons'}
	<ButtonUtility icon={Settings01} tooltip="Settings" />
{:else if id === 'verification-code-inputs'}
	<PinInput size="sm" bind:value={pin} maxlength={4} />
{:else if id === 'form'}
	<Label>Email</Label>
{:else if id === 'file-upload-trigger'}
	<FileUploadTrigger>
		{#snippet children({ open })}
			<Button size="sm" color="secondary" onclick={open}>Upload</Button>
		{/snippet}
	</FileUploadTrigger>
{:else if id === 'dot-icon'}
	<Dot class="text-fg-success-primary" />
{:else if id === 'logo'}
	<UntitledLogoMinimal class="h-8 text-fg-primary" />
{:else if id === 'payment-icons'}
	<VisaIcon class="h-6" />
{:else if id === 'social-icons'}
	<Google class="size-6" />
{:else if id === 'integration-icons'}
	<CursorIcon class="size-8" />
{:else if id === 'play-button-icon'}
	<PlayButtonIcon />
{:else if id === 'rating-stars'}
	<RatingStars rating={4.5} />
{/if}
