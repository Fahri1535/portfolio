const items = [
  ['Java', 'devicon-java-plain'],
  ['Android', 'devicon-android-plain'],
  ['Firebase', 'devicon-firebase-plain'],
  ['Laravel', 'devicon-laravel-plain'],
  ['PHP', 'devicon-php-plain'],
  ['MySQL', 'devicon-mysql-plain'],
  ['PostgreSQL', 'devicon-postgresql-plain'],
  ['Docker', 'devicon-docker-plain'],
  ['Tailwind CSS', 'devicon-tailwindcss-original'],
  ['Spring Boot', 'devicon-spring-plain'],
  ['Git', 'devicon-git-plain'],
  ['GitHub', 'devicon-github-original'],
];

export function marquee() {
  const chip = ([name, icon]) => `
    <span class="flex shrink-0 items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 text-muted transition-colors hover:border-accent hover:text-fg">
      <i class="${icon} text-xl leading-none"></i>
      <span class="whitespace-nowrap font-mono text-sm">${name}</span>
    </span>`;
  const group = `<div class="flex shrink-0 gap-3 pr-3">${items.map(chip).join('')}</div>`;
  return `
  <div class="marquee overflow-hidden py-8" aria-hidden="true"
       style="-webkit-mask-image:linear-gradient(to right,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(to right,transparent,#000 10%,#000 90%,transparent)">
    <div class="marquee-track">${group}${group}</div>
  </div>`;
}
