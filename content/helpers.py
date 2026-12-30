from content.part1 import add as _add, PAGES

def quiz(*items):
    out = '<section class="selfcheck noprint"><h2>Check yourself</h2><p>Answer each question first, then open it to see the answer.</p>'
    for i, (q, a) in enumerate(items, 1):
        out += f'<details class="quiz"><summary>{i}. {q}</summary><p>{a}</p></details>'
    return out + '</section>'

def example(text):
    return '<div class="dialogue"><p><b>At the table</b></p>' + text + '</div>'

def page(slug, title, icon, blurb, summary, body, questions=()):
    _add(slug, title, icon, blurb, summary, body + (quiz(*questions) if questions else ""))

def rule(slug, title, icon, blurb, summary, body, ex, cases, questions):
    html = body + '<h2>A worked example</h2>' + example(ex)
    html += '<h2>What do I do when…</h2><ul>' + ''.join(f'<li><b>{q}</b> {a}</li>' for q, a in cases) + '</ul>'
    page(slug, title, icon, blurb, summary, html, questions)

def table(headers, rows):
    h = ''.join(f'<th scope="col">{x}</th>' for x in headers)
    b = ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in row) + '</tr>' for row in rows)
    return f'<div class="table-wrap"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'

def field(name, label, area=False, rows=2):
    if area:
        return f'<label>{label}<textarea name="{name}" rows="{rows}"></textarea></label>'
    return f'<label>{label}<input name="{name}" type="text" maxlength="160"></label>'

def form(key, inner):
    return (f'<form class="character-form extra-form" data-save="{key}" autocomplete="off">{inner}</form>'
            '<div class="button-row noprint"><button class="btn" type="button" data-print>Print this page</button>'
            '<button class="btn secondary" type="button" data-clear>Clear this page</button></div>'
            '<p class="small noprint extra-status" role="status"></p>')
