<script lang="ts">
  interface Props {
    item: any;
    width: number;
    onClick: (e: MouseEvent) => void;
  }

  let { item, width, onClick }: Props = $props();
</script>

<button
  aria-label="111"
  style="width: {width}px"
  class="card"
  onclick={onClick}
>
  <article class="card__article">
    <div class="card__top">
      <img
        src={`/avatars/${item.avatar}.webp`}
        alt="avatars"
        class="card__avatar"
      />
      <div class="card__meta">
        <h3 class="card__name">{item.name}</h3>
        <time class="card__date">{item.data}</time>
      </div>
    </div>

    <p class="card__text">{item.feedback}</p>

    {#if item.contact}
      <div class="card__footer">
        <a
          class="card__contact"
          href={item.contact.startsWith("@")
            ? `https://t.me/${item.contact.slice(1)}`
            : "#"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <!-- <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M21.9 4.3l-3.2 15.2c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.3 12.7 1.4 11.2c-1.1-.3-1.1-1.1.2-1.6l18.8-7.3c.9-.3 1.7.2 1.5 2z"
              />
            </svg> -->
          {item.contact}
        </a>
      </div>
    {/if}
  </article>
</button>

<style lang="scss">
  .card {
    background: transparent;
    transition:
      transform 0.35s ease,
      box-shadow 0.35s ease,
      border-color 0.35s ease;
    box-sizing: border-box;
    position: relative;
    border: none;
    cursor: pointer;
    border-radius: 28px;
    display: flex;
    overflow: hidden;
    padding: 0;

    &__article {
      @include filter-blur(6px);
      background: rgba($color-white, 0.6);
      display: flex;
      flex-direction: column;
      padding: 40px 60px;
      @media (max-width: $is-mobile) {
        padding: 20px 30px;
      }
    }

    &__top {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: min(30px, 5vw);
    }

    &__avatar {
      flex-shrink: 0;
      width: min(100px, 15vw);
      height: min(100px, 15vw);
      border-radius: 50%;
      color: $color-white;
      box-shadow: 0 6px 16px -6px rgba($color-brand-dark, 0.55);
    }

    &__meta {
      min-width: 0;
    }

    &__name {
      font-size: 30px;
      font-weight: 400;
      color: $color-black;
      margin: 0 0 10px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      @media (max-width: $is-mobile) {
        font-size: 20px;
      }
    }

    &__date {
      font-size: 14px;
      color: $color-black;
    }

    &__text {
      font-size: 20px;
      line-height: 1.3;
      color: $color-black;
      margin: 0 0 min(40px, 6vw);
      overflow: hidden;
      text-align: left;
      @media (max-width: $is-mobile) {
        font-size: 16px;
      }
    }

    &__footer {
      margin-top: auto;
      padding-top: 16px;
      border-top: 1px solid $color-border;
    }

    &__contact {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 20px;
      font-weight: 400;
      color: $color-black;
      text-decoration: none;
      transition: opacity 0.2s ease;
      @media (max-width: $is-mobile) {
        font-size: 16px;
      }
      &:hover {
        opacity: 0.75;
      }
    }
  }
</style>
