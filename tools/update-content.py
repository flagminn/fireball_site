#!/usr/bin/env python3
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import time
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
IMAGE_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp', '.avif'}


def natural_key(path):
    return [int(part) if part.isdigit() else part.lower() for part in re.split(r'(\d+)', path.name)]


def source_images(folder):
    return sorted(
        (path for path in folder.iterdir() if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS),
        key=natural_key,
    )


def convert_image(source, destination, max_size, quality):
    subprocess.run([
        'convert', str(source), '-auto-orient', '-resize', f'{max_size}x{max_size}>',
        '-strip', '-quality', str(quality), str(destination),
    ], check=True)


def clear_generated(folder, prefix):
    folder.mkdir(parents=True, exist_ok=True)
    for path in folder.glob(f'{prefix}-*'):
        if path.is_file():
            path.unlink()


def build_gallery():
    sources = source_images(ROOT / 'source/photo')
    output = ROOT / 'assets/images/gallery'
    clear_generated(output, 'club')
    items = []
    for index, source in enumerate(sources, 1):
        digest = hashlib.sha256(source.read_bytes()).hexdigest()[:12]
        basename = f'club-{index:02d}'
        with Image.open(source) as image:
            width, height = image.size
        scale = min(1, 1920 / max(width, height))
        output_width = round(width * scale)
        output_height = round(height * scale)
        for size in (960, 1920):
            for extension, quality in (('webp', 84), ('avif', 58)):
                filename = f'{basename}-{size}.{extension}'
                convert_image(source, output / filename, size, quality)
        items.append({
            'base': f'assets/images/gallery/{basename}',
            'width': output_width,
            'height': output_height,
            'alt': f'Атмосфера клуба «Огненный Шар» — фотография {index}',
            'version': digest,
        })
    write_json(ROOT / 'assets/data/gallery.json', items)
    return items


def build_week_games():
    output = ROOT / 'assets/images/week-games'
    clear_generated(output, 'week')
    items = []
    seen = set()
    sources = source_images(ROOT / 'source/week_games')
    for source in sources:
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        if digest in seen:
            continue
        seen.add(digest)
        index = len(items) + 1
        filename = f'week-{index:02d}.webp'
        convert_image(source, output / filename, 1080, 92)
        with Image.open(source) as image:
            width, height = image.size
        items.append({
            'src': f'assets/images/week-games/{filename}',
            'width': min(width, 1080),
            'height': round(height * min(width, 1080) / width),
            'alt': f'Анонс игры недели в клубе «Огненный Шар» — {index}',
            'version': digest[:12],
        })
    write_json(ROOT / 'assets/data/week-games.json', items)
    return items


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def build():
    if not shutil.which('convert'):
        raise RuntimeError('Для оптимизации изображений нужен ImageMagick (команда convert).')
    gallery = build_gallery()
    week_games = build_week_games()
    faq = json.loads((ROOT / 'source/FAQ.json').read_text(encoding='utf-8'))
    write_json(ROOT / 'assets/data/faq.json', faq)
    data = (
        f'const galleryPhotos = {json.dumps(gallery, ensure_ascii=False)};\n'
        f'const weekGames = {json.dumps(week_games, ensure_ascii=False)};\n'
        f'const faqData = {json.dumps(faq, ensure_ascii=False)};\n'
    )
    (ROOT / 'js/showcase-data.js').write_text(data, encoding='utf-8')
    print(f'Готово: {len(gallery)} фото, {len(week_games)} афиш, {sum(len(chapter["items"]) for chapter in faq["chapters"])} вопросов.')


def fingerprint():
    digest = hashlib.sha256()
    for folder in (ROOT / 'source/photo', ROOT / 'source/week_games'):
        for path in source_images(folder):
            digest.update(path.name.encode())
            digest.update(path.read_bytes())
    faq = ROOT / 'source/FAQ.json'
    digest.update(faq.read_bytes())
    return digest.hexdigest()


def main():
    parser = argparse.ArgumentParser(description='Обновляет фото, афиши и FAQ сайта из source/.')
    parser.add_argument('--watch', action='store_true', help='Следить за исходниками и обновлять сайт автоматически.')
    parser.add_argument('--interval', type=float, default=2, help='Интервал проверки в секундах для --watch.')
    args = parser.parse_args()
    build()
    if not args.watch:
        return
    previous = fingerprint()
    print('Слежу за source/photo, source/week_games и source/FAQ.json. Остановка: Ctrl+C.')
    while True:
        time.sleep(args.interval)
        current = fingerprint()
        if current == previous:
            continue
        try:
            build()
            previous = current
        except (OSError, ValueError, subprocess.CalledProcessError) as error:
            print(f'Ошибка обновления: {error}')


if __name__ == '__main__':
    main()
