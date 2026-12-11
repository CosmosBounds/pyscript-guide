"""Keeps course navigation and read marks in sync with the browser."""

import json

from pyscript import document, window
from pyscript.ffi import create_proxy

STORAGE_KEY = "pyscript-archive.read-chapters.v1"
menu = document.querySelector(".course-menu")
links = document.querySelectorAll(".toc a")
buttons = document.querySelectorAll(".read-button")
known_ids = {link.dataset.lesson for link in links}
storage_status = document.getElementById("storage-status")


def load_read_chapters():
    try:
        saved = window.localStorage.getItem(STORAGE_KEY)
    except Exception:
        storage_status.hidden = False
        return set()
    try:
        records = json.loads(saved) if saved else []
    except (TypeError, ValueError):
        return set()
    if not isinstance(records, list):
        return set()
    return {entry for entry in records if isinstance(entry, str) and entry in known_ids}


def update_progress():
    document.getElementById("read-count").textContent = f"{len(read_chapters)} из {len(known_ids)}"
    document.getElementById("progress").value = len(read_chapters)
    for link in links:
        is_read = link.dataset.lesson in read_chapters
        link.classList.toggle("is-read", is_read)
        if is_read:
            link.setAttribute("aria-label", link.children.item(1).textContent + ", прочитано")
        else:
            link.removeAttribute("aria-label")
    for button in buttons:
        is_read = button.dataset.lesson in read_chapters
        button.setAttribute("aria-pressed", "true" if is_read else "false")
        button.querySelector(".read-label").textContent = (
            "Прочитано" if is_read else "Отметить прочитанной"
        )


def update_navigation():
    fragment = window.location.hash
    prefix = "#chapter-"
    current = fragment[len(prefix):] if fragment.startswith(prefix) else "01"
    if current not in known_ids:
        current = "01"
    for link in links:
        if link.dataset.lesson == current:
            link.setAttribute("aria-current", "location")
        else:
            link.removeAttribute("aria-current")


def chapter_changed(event):
    update_navigation()


def close_mobile_menu(event):
    menu.open = False


def toggle_read(event):
    chapter = event.currentTarget.dataset.lesson
    # Read the latest marks before writing, so different tabs can update the same list.
    if storage_status.hidden:
        read_chapters.clear()
        read_chapters.update(load_read_chapters())
    if chapter in read_chapters:
        read_chapters.remove(chapter)
    else:
        read_chapters.add(chapter)
    try:
        window.localStorage.setItem(STORAGE_KEY, json.dumps(sorted(read_chapters)))
        storage_status.hidden = True
    except Exception:
        storage_status.hidden = False
    update_progress()


def sync_progress(event):
    if event.key in (None, STORAGE_KEY):
        read_chapters.clear()
        read_chapters.update(load_read_chapters())
        update_progress()


read_chapters = load_read_chapters()
update_progress()
update_navigation()

on_chapter_change = create_proxy(chapter_changed)
on_storage_change = create_proxy(sync_progress)
on_menu_click = create_proxy(close_mobile_menu)
on_read_click = create_proxy(toggle_read)
window.addEventListener("hashchange", on_chapter_change)
window.addEventListener("storage", on_storage_change)
for link in links:
    link.addEventListener("click", on_menu_click)
for button in buttons:
    button.addEventListener("click", on_read_click)
    button.disabled = False
