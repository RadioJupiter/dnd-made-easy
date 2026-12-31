const assert = require('assert');
const {start} = require('./browser');
(async () => {
  const b = await start();
  try {
    const base = process.argv[2] || '';
    await b.viewport(1280, 1000);
    await b.go(base + 'dice-den.html');
    await b.ev("localStorage.removeItem('dnd-made-easy-dice-set')");
    await b.go(base + 'dice-den.html');
    await b.wait("document.querySelectorAll('#den-sets [data-set]').length === 5");
    const names = await b.ev("[...document.querySelectorAll('#den-sets [data-set] b')].map(x => x.textContent)");
    assert.deepEqual(names, ['Cat', 'Little Monsters', 'Slime', 'Dragon Egg', 'Starry Night']);
    assert.equal(await b.ev("document.querySelectorAll('#den-sets svg').length"), 5);
    await b.ev(`document.querySelector('#den-sets [data-set="starry"]').click()`);
    assert.equal(await b.ev("localStorage.getItem('dnd-made-easy-dice-set')"), 'starry');
    await b.go(base + 'dice-den.html');
    await b.wait(`document.querySelector('#den-sets [data-set="starry"]').getAttribute('aria-pressed') === 'true'`);

    await b.ev(`document.querySelector('[data-sides="6"]').click()`);
    await b.ev("(() => { const c=document.getElementById('den-count'); c.value='2'; c.dispatchEvent(new Event('input')); const m=document.getElementById('den-mod'); m.value='3'; m.dispatchEvent(new Event('input')); })()");
    assert.equal(await b.ev("document.getElementById('den-notation').textContent"), '2d6 + 3');
    assert.equal(await b.ev(`document.querySelector('[data-mode="advantage"]').disabled`), true);
    await b.ev("document.getElementById('den-roll').click()");
    const pool = await b.ev("document.getElementById('den-words').textContent");
    assert.match(pool, /You rolled \d+ and \d+\. Then you added 3\. The total is \d+ \+ \d+ \+ 3 = \d+\./);
    const total = Number(await b.ev("document.getElementById('den-total').textContent"));
    assert(total >= 5 && total <= 15, 'pool total ' + total);
    assert.equal(await b.ev("document.querySelectorAll('#den-faces svg').length"), 2);

    await b.ev(`document.querySelector('[data-sides="20"]').click()`);
    await b.ev("(() => { const c=document.getElementById('den-count'); c.value='1'; c.dispatchEvent(new Event('input')); const m=document.getElementById('den-mod'); m.value='0'; m.dispatchEvent(new Event('input')); })()");
    assert.equal(await b.ev(`document.querySelector('[data-mode="advantage"]').disabled`), false);
    await b.ev(`document.querySelector('[data-mode="advantage"]').click()`);
    await b.ev("document.getElementById('den-roll').click()");
    const adv = await b.ev("document.getElementById('den-words').textContent");
    const am = adv.match(/You rolled (\d+) and (\d+) with advantage\. You kept (\d+)\./);
    assert(am, adv);
    assert.equal(Number(am[3]), Math.max(Number(am[1]), Number(am[2])));
    assert.equal(await b.ev("document.querySelectorAll('#den-faces .dropped').length"), 1);

    await b.ev(`document.querySelector('[data-mode="disadvantage"]').click()`);
    await b.ev("document.getElementById('den-roll').click()");
    const dis = await b.ev("document.getElementById('den-words').textContent");
    const dm = dis.match(/You rolled (\d+) and (\d+) with disadvantage\. You kept (\d+)\./);
    assert(dm, dis);
    assert.equal(Number(dm[3]), Math.min(Number(dm[1]), Number(dm[2])));

    await b.ev(`document.querySelector('[data-mode="normal"]').click()`);
    await b.ev("window.DiceDenArt.rollDie = () => 20");
    await b.ev("document.getElementById('den-roll').click()");
    assert.equal(await b.ev("document.querySelectorAll('#den-faces .sparkle').length"), 1);
    assert.match(await b.ev("document.getElementById('den-note').textContent"), /Natural 20/);
    assert(await b.ev("document.getElementById('den-burst').children.length > 0"));
    await b.ev("window.DiceDenArt.rollDie = () => 1");
    await b.ev("document.getElementById('den-roll').click()");
    assert.equal(await b.ev("document.querySelectorAll('#den-faces .sad').length"), 1);
    assert.match(await b.ev("document.getElementById('den-note').textContent"), /Natural 1/);

    assert(await b.ev("document.querySelectorAll('#den-history li').length >= 4"));
    assert.match(await b.ev("document.querySelector('#den-history li').textContent"), /total is/);
    await b.ev("document.getElementById('den-clear').click()");
    assert.equal(await b.ev("document.getElementById('den-history-wrap').hidden"), true);

    await b.ev(`document.querySelector('[data-use="4"]').click()`);
    assert.match(await b.ev("document.getElementById('use-text').textContent"), /d4/);
    await b.ev("document.getElementById('hist-1000').click()");
    assert.equal(await b.ev("document.querySelectorAll('#hist-bars .den-bar').length"), 11);
    assert.match(await b.ev("document.getElementById('hist-text').textContent"), /1000 rolls of 2d6/);
    assert.match(await b.ev("document.getElementById('avg-out').textContent"), /3\.5/);
    assert.equal(await b.ev("document.getElementById('hit-chance').textContent"), '55%');
    assert.equal(await b.ev("document.getElementById('adv-normal').textContent"), '55%');
    assert.equal(await b.ev("document.getElementById('crit-n').textContent"), '5%');
    assert.equal(await b.ev("document.getElementById('crit-a').textContent"), '9.8%');
    assert.match(await b.ev("document.getElementById('dmg-out').textContent"), /Expected damage/);
    assert.equal(await b.ev("document.querySelectorAll('.lesson-summary').length"), 7);
    assert.equal(await b.ev("document.querySelectorAll('details.quiz').length"), 14);

    await b.go(base + 'dice.html');
    await b.wait("document.getElementById('dice-page-sets')");
    assert.equal(await b.ev(`document.querySelector('#dice-page-sets [data-set="starry"]').getAttribute('aria-pressed')`), 'true');
    await b.ev("document.getElementById('dice-form').requestSubmit()");
    await b.sleep(40);
    assert(await b.ev("document.querySelectorAll('#dice-page-faces svg').length >= 1"));

    for (const width of [320, 390]) {
      await b.viewport(width, 800);
      await b.go(base + 'dice-den.html');
      const overflow = await b.ev("document.documentElement.scrollWidth - document.documentElement.clientWidth");
      assert(overflow <= 1, 'overflow ' + overflow + ' at ' + width);
      await b.shot('/tmp/dice-den-' + width + '.png');
    }
    assert.deepEqual(b.errors, []);
    console.log('Dice Den checks passed');
  } finally {
    await b.close();
  }
})().catch(err => { console.error(err); process.exit(1); });
