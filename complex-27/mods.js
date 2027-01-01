(()=>{
const groups=[
[
['moreYin','Тьма по подписке','Инь атакует на 50% чаще.','moon','+'],
['moreYang','Второе солнце','Ян атакует на 50% чаще.','sun','+'],
['duo','Семейный подряд','Инь и Ян атакуют на 50% чаще каждый.','pair'],
['spring','Придержите лифт!','Дверь закрывается на 5 с. После открытия остывает 10 с.','door','5'],
['stealth','Режим инкогнито','Ян обходит сотрудников. Его нет на карте, даже на −7.','ghost'],
['dry','Кто выпил антифриз?','В баке осталось 60% охлаждающей жидкости.','drop','−'],
['repair','Мастер уже выехал','Ремонт каждой аварии занимает вдвое больше времени.','wrench'],
['allOff','Страйк!','Если Инь выбивает пробки, отключаются все 10 автоматов.','bolt','10'],
['double','Пальцы в варежках','С вероятностью 50% переключится ещё один автомат.','switch'],
['jam','Дёрни ещё раз','Дверца щитка иногда заедает. Второй рывок её откроет.','lock'],
['steady','Лампочка в доле','При приближении Иня настольная лампа не мигает.','lamp'],
['short','А часы-то спешат','До взрыва осталось меньше времени.','clock','−'],
['lethal','Убийственная фотогеничность','Вспышка Яна при открытой двери теперь смертельна.','skull'],
['audit','А справка есть?','Администратор запрашивает 10–14 подтверждений на папку.','paper'],
['slow','Интернет по талонам','Каждая папка передаётся на 10–15 секунд дольше.','snail'],
['hot','Батареи дали','Системы нагреваются на 10% быстрее.','temp','+'],
['blind','Всё штатно, товарищ','На ПК скрыты нагрузка и сводка аварий. Проверяй камеры.','eye'],
['loadUp','К майнеру вопросов нет','Нагрузка от каждого источника выше на 5%.','chip','+']
],[
['lessYin','Тьма на полставки','Инь атакует на 50% реже.','moon','−'],
['lessYang','Облачно с прояснениями','Ян атакует на 50% реже.','sun','−'],
['fuses','Пробки с гарантией','Инь больше не отключает электричество.','shield'],
['noYin','Тьма в отпуске','Инь не появляется ни в офисе, ни на плане эвакуации.','moon','×'],
['noYang','Солнце село','Ян пропускает смену. В том числе на плане эвакуации.','sun','×'],
['long','Ещё пять минуточек','До взрыва реактора 12 минут.','clock','+'],
['full','До полного, пожалуйста','Бак с охлаждающей жидкостью заполнен на 100%.','drop','+'],
['cool','Окно приоткрыли','Системы нагреваются на 20% медленнее.','temp','−'],
['rare','ТО пройдено','Интервалы между авариями на камерах втрое длиннее.','cam'],
['stable','Электрик трезв','Случайных отключений питания нет. Инь всё ещё опасен.','plug'],
['loadDown','Энергосберегайка','Нагрузка от каждого источника ниже на 5%.','chip','−']
],[
['rush','Час пик','Битва между светом, тьмой и человеком.','rush']
]];
const rushGroups=[[
 ['rhYinUp','Тьма без очереди','Инь атакует чаще.','moon','+'],
 ['rhYangUp','Солнце вышло на бис','Ян атакует чаще.','sun','+'],
 ['rhRage','Бомбят оба','Оба атакуют чаще. На реакцию меньше времени.','rage'],
 ['rhLogo','Купите Premium','Z-336 закрывает обзор своей символикой.','ad'],
 ['rhMute','Микрофон за 0 ₽','Атаки Иня и Яна проходят беззвучно.','mute'],
 ['rhLamp','Лампочка в доле','Инь больше не вызывает мерцание лампы.','lamp','×'],
 ['rhGhost','Ян в режиме инкогнито','Яна не видно в коридорах.','ghost'],
 ['rhHard','Добивание в подарок','На спецатаки сложнее среагировать. Они чаще повторяются.','encore']
],[
 ['rhYinDown','Инь взял отгул','Инь атакует реже.','moon','−'],
 ['rhYangDown','Обеденный закат','Ян атакует реже.','sun','−'],
 ['rhCalm','Валерьянка на двоих','Инь и Ян атакуют реже.','tea'],
 ['rhPanel','Щиток прошёл полиграф','Лампочки щитка больше не врут.','truth'],
 ['rhFew','Бюджет на спецэффекты урезан','Спецатаки встречаются реже.','budget'],
 ['rhFuse','Пробки на суперклее','Инь больше не выбивает пробки.','plug','✓'],
 ['rhCold','Дунул на процессор','Системы нагреваются медленнее.','fan']
]];
const rushIds=new Set(rushGroups.flat().map(row=>row[0]));
const conflicts=['rhYinUp rhYinDown','rhYangUp rhYangDown','rhRage rhCalm','rhHard rhFew','moreYin lessYin noYin duo','moreYang lessYang noYang duo','spring rush','dry full','hot cool','short long','loadUp loadDown','allOff fuses','noYin allOff','noYin fuses','noYin steady','noYang stealth','noYang lethal'].map(x=>x.split(' '));
const choices=new Set(),key='sifMods67';
function select(id){
 if(id==='rush'){
   const active=choices.has(id);choices.clear();if(!active)choices.add(id);return
 }
 if(rushIds.has(id)!==choices.has('rush')||choices.delete(id))return;
 for(const group of conflicts)if(group.includes(id))for(const other of group)choices.delete(other);
 choices.add(id)
}
try{for(const id of JSON.parse(sessionStorage.getItem(key)||'[]'))if(rushIds.has(id)||groups.flat().some(row=>row[0]===id))select(id)}catch{}
window.shiftOptions=()=>Object.fromEntries([...choices].map(id=>[id,true]));
function save(){
 try{sessionStorage.setItem(key,JSON.stringify([...choices]))}catch{}
}
window.incidentMods={get groups(){return choices.has("rush")?rushGroups:groups},change(id){select(id);save()},reset(){const rush=choices.has("rush");choices.clear();if(rush)choices.add("rush");save()}};
save();
})();