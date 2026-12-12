from pyscript import document, when

quantity = 0

@when("click", "#add")
def add(event):
    global quantity
    quantity += 1
    document.querySelector("#total").textContent = f"В корзине: {quantity} шт. · {quantity * 890} ₽"

@when("click", "#clear")
def clear(event):
    global quantity
    quantity = 0
    document.querySelector("#total").textContent = "В корзине пусто"

@when("change", "#genre")
def filter_events(event):
    genre = event.target.value
    for item in document.querySelectorAll("#events li"):
        item.hidden = genre != "Все" and not item.textContent.endswith(genre)

for control in document.querySelectorAll("button, select"):
    control.disabled = False
document.querySelector("#loading").hidden = True
