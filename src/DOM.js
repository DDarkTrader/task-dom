/**
 * 1. Вставка элементов на страницу
 */
export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const el = document.createElement(tag);
        el.textContent = content;
        document.body.append(el);
    }
}

/**
 * 2. Генерация дерева вложенных DIV
 */
export function generateTree(childrenCount, level) {
    function createNode(currentLevel) {
        const el = document.createElement('div');
        el.className = `item_${currentLevel}`;
        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                el.append(createNode(currentLevel + 1));
            }
        }
        return el;
    }
    return createNode(1);
}

/**
 * 3. Замена элементов первого уровня
 */
export function replaceNodes() {
    // 1. Создаем дерево (глубина 3, 2 ветки - как на снимке)
    // Если вы хотите, чтобы использовалось именно 3 ветки, поменяйте 2 на 3.
    const root = generateTree(2, 3);

    // 2. Получаем всех прямых потомков (элементы первого уровня)
    const firstLevelNodes = Array.from(root.children);

    // 3. Проходим по первым трем элементам и заменяем их
    for (let i = 0; i < 3; i++) {
        // Если элемента нет (например, их всего 2), пропускаем
        if (firstLevelNodes[i]) {
            const section = document.createElement('section');
            section.className = 'item_2';

            // Переносим всё содержимое из старого DIV в новый SECTION
            while (firstLevelNodes[i].firstChild) {
                section.append(firstLevelNodes[i].firstChild);
            }

            // Заменяем старый элемент на новый
            firstLevelNodes[i].replaceWith(section);
        }
    }

    return root;
}
