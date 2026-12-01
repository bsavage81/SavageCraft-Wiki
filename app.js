const input = document.querySelector('#search');
const results = document.querySelector('#results');
const status = document.querySelector('#search-status');
const entries = JSON.parse(document.querySelector('#search-data').textContent);

function decode(text) {
  const field = document.createElement('textarea');
  field.innerHTML = text;
  return field.value;
}

const query = new URLSearchParams(location.search).get('q')?.trim() ?? '';
input.value = query;
if (query) {
  const terms = query.toLowerCase().split(/\s+/);
  const matches = entries.filter(entry => {
    const text = decode(`${entry.section} ${entry.text}`).toLowerCase().replaceAll('fish meal', 'fishmeal fish meal');
    return terms.every(term => text.includes(term));
  });
  status.textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? 'entry' : 'entries'} found.`
    : 'No matching entries. Try a creature, item, or activity.';
  for (const entry of matches) {
    const item = document.createElement('li');
    item.className = 'card';
    const heading = document.createElement('h2');
    const link = document.createElement('a');
    link.href = `../${entry.slug}/#${entry.id}`;
    link.textContent = decode(entry.heading);
    heading.append(link);
    const section = document.createElement('p');
    section.textContent = entry.section;
    item.append(heading, section);
    results.append(item);
  }
} else {
  status.textContent = 'Enter a creature, item, or activity to search all wiki pages.';
}
