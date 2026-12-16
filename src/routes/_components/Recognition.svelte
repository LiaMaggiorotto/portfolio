<script>
  import { onMount, onDestroy } from "svelte";
  import { quotes } from "$lib/recognition.js";

  let current = 0;

  function next() {
    current = (current + 1) % quotes.length;
  }

  function prev() {
    current = (current - 1 + quotes.length) % quotes.length;
  }

  function goTo(i) {
    current = i;
  }
</script>

<section
  id="recognition"
  class="w-full py-[3rem] px-[1.5rem] md:py-[6rem] md:px-[4rem] bg-whipped-cream"
>
  <!-- Header -->
  <div class="max-w-2xl mx-auto flex flex-col items-center text-center mb-[1rem]">
    <p class="text-[11px] uppercase tracking-[0.3em] text-mocha-latte mb-[16px]">Recognition</p>
    <h2 class="font-[fraunces] text-[1.6rem] md:text-5xl text-dark-chocolate leading-tight">
      What <em class="italic font-light">people say.</em>
    </h2>
    <div class="w-[40px] h-[1px] bg-creme-brulee mt-[20px]"></div>
  </div>

  <!-- Quote spotlight -->
  <div class="Recognition-stage relative max-w-2xl mx-auto">
    <button
      on:click={prev}
      aria-label="Previous recognition"
      class="Recognition-arrow group absolute left-0 top-1/2 -translate-y-1/2 z-10 shrink-0 w-[32px] h-[32px] md:w-[40px] md:h-[40px] rounded-full flex items-center justify-center text-mocha-latte hover:bg-coconut-flour/60 hover:text-espresso-martini transition-all duration-200 cursor-pointer"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="transition-transform duration-200 group-hover:-translate-x-[2px]">
        <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <button
      on:click={next}
      aria-label="Next recognition"
      class="Recognition-arrow group absolute right-0 top-1/2 -translate-y-1/2 z-10 shrink-0 w-[32px] h-[32px] md:w-[40px] md:h-[40px] rounded-full flex items-center justify-center text-mocha-latte hover:bg-coconut-flour/60 hover:text-espresso-martini transition-all duration-200 cursor-pointer"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="transition-transform duration-200 group-hover:translate-x-[2px]">
        <path d="M9 6L15 12L9 18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <div class="Recognition-quote-grid grid items-start px-[44px] md:px-[64px]">
      {#each quotes as quote, i}
        <div
          class="Recognition-quote-slide flex flex-col items-center text-center gap-[20px] transition-opacity duration-300 {i === current ? 'opacity-100' : 'opacity-0 pointer-events-none'}"
          aria-hidden={i !== current}
        >
          <div class="flex flex-col items-center gap-[6px]">
            <span class="font-[fraunces] text-[36px] text-creme-brulee leading-none select-none">"</span>
            <div class="flex flex-col gap-[10px]">
              {#each quote.text.split("\n\n") as paragraph}
                <p class="font-[fraunces] italic text-[18px] md:text-[22px] text-espresso-martini leading-relaxed">
                  {paragraph}
                </p>
              {/each}
            </div>
          </div>
          <div>
            <p class="font-semibold text-dark-chocolate text-[13px]">{quote.name}</p>
            <p class="text-[12px] text-mocha-latte">{quote.title}</p>
            <p class="text-[11px] uppercase tracking-widest text-espresso-martini opacity-70 mt-[4px]">{quote.context}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Dots -->
  <div class="flex justify-center items-center gap-[8px] mt-[32px]">
    {#each quotes as _, i}
      <button
        on:click={() => goTo(i)}
        aria-label="Go to recognition {i + 1}"
        class="Recognition-dot h-[7px] rounded-full transition-all duration-300 cursor-pointer {i === current ? 'w-[22px] bg-creme-brulee' : 'w-[7px] bg-coconut-flour hover:bg-mocha-latte/40'}"
      ></button>
    {/each}
  </div>
</section>

<style>
  /* Every slide occupies the same grid cell, so the container's height is
     always the tallest quote — switching quotes never resizes the section
     or shifts the arrows/dots below it. */
  .Recognition-quote-grid > .Recognition-quote-slide {
    grid-area: 1 / 1;
  }
</style>
