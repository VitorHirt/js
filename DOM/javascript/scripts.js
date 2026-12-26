const ctx = document.getElementById('myChart').getContext('2d');
const ctx2 = document.getElementById('myChart2').getContext('2d');
const ctx3 = document.getElementById('myChart3').getContext('2d');

new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [],
      datasets: [{
        label: '',
        data: [850, 1600, 420, 310],
        backgroundColor: [
          '#3b82f6',
          '#10b981',
          '#f59e0b',
          '#8b5cf6'
        ],
        borderColor: '#ffffff',
        borderWidth: 2,
        borderRadius: 6,
        spacing: 2,
        hoverOffset: 8,
        hoverOffset: 0
      }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false 
            },
            title: {
                display: false 
            },
            tooltip: {
                enabled: false 
            }
        },
    },
    scales: {
        x: {
            display: false, 
            grid: { display: false },
            border: { display: false },
            ticks: { display: false }
        },
        y: {
            display: false, 
            grid: { display: false },
            border: { display: false }, 
            ticks: { display: false }
        }
    }
});

new Chart(ctx2, {
  type: 'bar',
  data: {
    labels: ['', '', '', '', '', '', '', ''],
    datasets: [{
      label: '',
      data: [850, 1600, 420, 310, 200, 500, 100, 270],
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#8b5cf6'
      ],
      borderColor: '#1e293b',
      borderWidth: .8,
      borderRadius: 4,      
      borderSkipped: false, 
      barPercentage: 1.4,  
      categoryPercentage: .5,
    }]
  },
  options: {
    responsive: true,
    plugins: {
        legend: {
            display: false 
        },
        title: {
            display: false 
        },
        tooltip: {
            enabled: false 
        }
    },
    scales: {
        x: {
            display: false, 
            grid: { display: false },
            border: { display: false },
            ticks: { display: false }
        },
        y: {
            display: false, 
            grid: { display: false },
            border: { display: false }, 
            ticks: { display: false }
        }
    }
  }
});

new Chart(ctx3, {
  type: 'bar',
  data: {
    labels: ['', '', '', '', '', '', '', ''],
    datasets: [{
      label: '',
      data: [850, 1600, 420, 310, 200, 500, 100, 270],
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#8b5cf6'
      ],
      borderColor: '#1e293b',
      borderWidth: .8,
      borderRadius: 4,      
      borderSkipped: false, 
      barPercentage: 1.4,  
      categoryPercentage: .5,
    }]
  },
  options: {
    responsive: true,
  }
});

const mobile = window.document.getElementById('mobile');

mobile.addEventListener('click', function () {
  const drawer_flex = window.document.getElementById('drawer_flex');
  const active_nav = window.document.getElementById('nav_drawer');
  const overlay_drawer = window.document.getElementById('overlay_drawer');
  
  drawer_flex.classList.toggle('active');
  active_nav.classList.toggle('active_nav');
  overlay_drawer.classList.toggle('active_overlay_drawer');
});

const close_drawer = window.document.getElementById('close_drawer');

close_drawer.addEventListener('click', function() {
  const drawer_flex = window.document.getElementById('drawer_flex');
  const active_nav = window.document.getElementById('nav_drawer');
  const overlay_drawer = window.document.getElementById('overlay_drawer');

  drawer_flex.classList.toggle('active');
  active_nav.classList.toggle('active_nav');
  overlay_drawer.classList.toggle('active_overlay_drawer');
});

const overlay_drawer = window.document.getElementById('overlay_drawer');

overlay_drawer.addEventListener('click', function() {
  const drawer_flex = window.document.getElementById('drawer_flex');
  const active_nav = window.document.getElementById('nav_drawer');
  const overlay_drawer = window.document.getElementById('overlay_drawer');

  drawer_flex.classList.toggle('active');
  active_nav.classList.toggle('active_nav');
  overlay_drawer.classList.toggle('active_overlay_drawer');
});

const element_modal = window.document.getElementById('element_modal');

const newDiv = document.createElement("div");
newDiv.classList.add("modal");

newDiv.innerHTML = `
  <h3>Informações do Gráfico</h3>
  <p>Gráficos indisponíveis</p>
  <button type="button">Filter</button>
`;

element_modal.appendChild(newDiv);

const hover_ellipsis = window.document.querySelector('.hover_ellipsis');

hover_ellipsis?.addEventListener('click', (event) => {
  event.stopPropagation(); // evita que este clique dispare o listener do document
  element_modal?.classList.toggle('active');
});

document.addEventListener('click', (event) => {
  if (!element_modal || !element_modal.classList.contains('active')) return;

  const clicouNoModal = element_modal.contains(event.target);
  const clicouNoBotao = hover_ellipsis?.contains(event.target);

  if (!clicouNoModal && !clicouNoBotao) {
    element_modal.classList.toggle('active');
  }
});

const drop_shadow_id = window.document.querySelectorAll('.drop_shadow_id');
const drop_shadow_p = window.document.querySelectorAll('.drop_shadow_p');

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.drop_shadow_id');
  if (!trigger) return;

  const card =  trigger.parentElement;
  const targetP = card?.querySelector('.drop_shadow_p');

  targetP?.classList.toggle('dropOpen');
});


const block = document.querySelector(".grid_block");
const getCards = () => Array.from(block.querySelectorAll(".grid1, .grid2, .grid3"));
const [prevBtn, nextBtn] = document.querySelectorAll(".value_grid > div:last-child button");

const slotClasses = ["grid1", "grid2", "grid3"];

function rotateCarousel(direction) {
    const cardsBefore = getCards();
    const firstRects = new Map(cardsBefore.map(card => [card, card.getBoundingClientRect()]));

    if (direction === "next") {
        const lastCard = cardsBefore[cardsBefore.length - 1];
        block.insertBefore(lastCard, cardsBefore[0]);
    } else {
        const firstCard = cardsBefore[0];
        const lastCard = cardsBefore[cardsBefore.length - 1];
        block.insertBefore(firstCard, lastCard.nextSibling);
    }

    const cardsAfter = getCards();
    cardsAfter.forEach((card, i) => {
        card.classList.remove("grid1", "grid2", "grid3");
        card.classList.add(slotClasses[i]);
    });

    cardsAfter.forEach(card => {
        const first = firstRects.get(card);
        const last = card.getBoundingClientRect();
        if (!first) return;

        const dx = first.left - last.left;
        const dy = first.top - last.top;

        card.style.transition = "none";
        card.style.translate = `${dx}px ${dy}px`;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                card.style.transition = "translate 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
                card.style.translate = "0px 0px";
            });
        });
    });
}

nextBtn.addEventListener("click", () => rotateCarousel("next"));
prevBtn.addEventListener("click", () => rotateCarousel("prev"));