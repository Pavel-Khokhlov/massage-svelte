<script lang="ts">
  import maxSvg from "#lib/assets/icons/max.svg?raw";
  import phoneSvg from "#lib/assets/icons/phone.svg?raw";
  import mailSvg from "#lib/assets/icons/mail.svg?raw";
  import { getDict, type Lang } from "#lib/i18n/common";

  interface Props {
    lang?: Lang;
    title?: string;
    only?: string;
    section?: "footer" | "menu" | "contacts" | "header" | "control";
  }

  let { lang, title, only, section }: Props = $props();

  const getCurrent = () => getDict(lang);

  let contacts = [
    {
      platform: "phone",
      label: "+7 (993) 251-50-89",
      url: "tel:+79932515089",
    },
    {
      platform: "max",
      label: "+7 (993) 251-50-89",
      url: "https://max.ru/u/f9LHodD0cOKWPm7QnB36jaV2UUIDYYjY4YfVa9MMM2yYCSR3R_PyWxLHaoo",
    },
    /* {
      platform: "whatsapp",
      label: "+7 (993) 251-50-89",
      url: "https://wa.me/+79932515089",
    }, */
    { platform: "mail", label: "Mail@mail.ru", url: "mail@mail.ru" },
  ];

  let visibleContacts = $derived(
    contacts.filter((c) => {
      if (only) return c.platform === only;
      return !(
        (section === "header" || section === "control" || section === "menu") &&
        c.platform === "mail"
      );
    }),
  );

  const getSvg = (value: string) => {
    if (value === "max") return maxSvg;
    if (value === "mail") return mailSvg;
    return phoneSvg;
  };
  const getLabel = (value: string) => {
    if (value === "max") return getCurrent().buttons.write;
    return getCurrent().buttons.call;
  };
</script>

<div class={`contacts__wrapper ${section}`}>
  {#if title}
    <h5 class="contacts__title">{title}</h5>
  {/if}

  <!-- ЦИКЛ по соцсетям -->
  {#if contacts.length}
    <ul class={`contacts__list ${section}`}>
      {#each visibleContacts as contact (contact.platform)}
        <li class="contacts__item">
          <a
            href={contact.url}
            target="_blank"
            rel="noopener noreferrer"
            class={`contacts__link ${section} ${contact.platform}`}
            aria-label={contact.platform}
          >
            <span class={`contacts__icon ${section}`}
              >{@html getSvg(contact.platform)}</span
            >
            {#if section !== "control"}
              <span class={`contacts__label ${section}`}
                >{section === "header" || section === "menu"
                  ? getLabel(contact.platform)
                  : contact.label}</span
              >{/if}
          </a>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style lang="scss">
  .contacts {
    &__wrapper {
      display: block;
      margin-right: 2vw;
      &:is(.header, .control) {
        margin: 0;
      }
    }
    &__title {
      color: $color-brand-light;
      opacity: 1;
    }

    &__list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      gap: 10px;
      @media (min-width: $is-mobile) {
        flex-direction: column;
        gap: 10px;
      }
      &:is(.header, .menu) {
        flex-direction: column;
      }
      &.control {
        gap: 0;
      }
      &.menu {
        gap: 20px;
        margin-top: 10lvh;
      }
    }

    &__link {
      display: flex;
      align-items: center;
      text-decoration: none;
      &:is(.header, .menu) {
        color: $color-white;
        padding: 2px 12px 2px 8px;
        border-radius: 99px;
        min-width: 120px;
        &.phone {
          background: -webkit-linear-gradient(90deg, #0080bf, #32cd32);
          background: linear-gradient(90deg, #0080bf, #32cd32);
        }
        &.max {
          background: linear-gradient(
            135deg,
            rgb(0, 113, 255),
            rgb(139, 0, 255)
          );
        }
      }
      &.menu {
        width: 60%;
        margin: 0 auto;
        display: flex;
        justify-content: center;
      }
      &.footer {
        color: $color-brand-light;
        opacity: 0.3;
        transition: $transition-app;
        &:hover {
          transition: $transition-app;
          opacity: 1;
        }
      }
      &.control {
        color: $color-brand-light;
      }
    }

    &__icon {
      display: block;
      width: 30px;
      height: 30px;
      &:is(.header, .control, .menu) {
        width: 20px;
        height: 20px;
        padding: 8px;
      }
      @media (min-width: $is-mobile) {
        width: 20px;
        height: 20px;
      }
    }

    &__label {
      display: block;
      font-size: 16px;
      margin-left: 10px;
      &.footer {
        @media (max-width: $is-mobile) {
          display: none;
        }
      }
      &:is(.header, .menu) {
        display: block;
        margin: 0;
      }
      &.menu {
        font-size: 18px;
        font-weight: 300;
      }
    }
  }
</style>
