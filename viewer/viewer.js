// Shows soil samples as bars.
export function mount(container, { data, selected, onSelect }) {
  const list = document.createElement('ul');
  list.className = 'samples';
  container.append(list);

  function render() {
    list.replaceChildren(...data[0].records.map(({ id, name, ph }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = `${name}: pH ${ph}`;
      button.style.setProperty('--size', `${ph / 14 * 100}%`);
      button.setAttribute('aria-pressed', String(id === selected));
      button.addEventListener('click', () => onSelect(id));
      const item = document.createElement('li');
      item.append(button);
      return item;
    }));
  }

  render();
  return {
    update(changes) {
      ({ data = data, selected = selected } = changes);
      render();
    },
  };
}
