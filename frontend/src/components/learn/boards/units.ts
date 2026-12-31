import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'units',
  title: t(
    'How fast is one carriage per second?',
    'Un wagon par seconde, quelle vitesse ?',
    '1 秒に 1 両分ってどんな速さ？',
  ),
  subtitle: t(
    'Measure a model train, run the real one past a post and see why a square metre holds ten thousand tiny squares.',
    'Mesurez un train miniature, regardez passer le vrai et voyez comment dix mille carrés tiennent dans un mètre carré.',
    '鉄道模型の寸法から実車の速度へ。1 平方メートルに小さな正方形が 1 万個入る理由も見ます。',
  ),
  lessons: [
    {
      id: 'length',
      title: t('Build the model', 'Construire la maquette', '模型を作る'),
      references: ['UnitConvert'],
      expression: '{UnitConvert[25,"m","cm"],UnitConvert[25,"cm","in"],UnitConvert[10,"in","cm"]}',
      steps: [
        {
          heading: t('What does 25 measure?', 'Que mesure le nombre 25 ?', '25 は何の長さ？'),
          body: t(
            'A real railway carriage measures 25 metres. On the model maker’s bench a miniature measures 25 centimetres. The number agrees, yet one fits in a room and the other hardly fits in a street. The unit tells us which ruler we used.',
            'Une vraie voiture de train mesure 25 mètres. Sur l’établi, une miniature mesure 25 centimètres. Même nombre, pourtant l’une entre dans une pièce et l’autre occupe presque toute une rue. L’unité indique la règle utilisée.',
            '実物の車両は 25 メートル、机の上の模型は 25 センチメートルです。同じ 25 でも、一方は部屋に収まり、もう一方は道路を長く占めます。単位がどんな物差しで測ったかを教えてくれます。',
          ),
        },
        {
          heading: t('A hundred small steps', 'Cent petits pas', '100 個の小さな目盛り'),
          body: t(
            'One metre contains a hundred centimetres. Replace every metre of the real carriage by its hundred little marks. Counting in smaller units makes the number larger. The carriage stays the same length.',
            'Un mètre contient cent centimètres. Remplaçons chaque mètre de la vraie voiture par cent petites graduations. Compter en unités plus petites augmente le nombre. La voiture garde sa longueur.',
            '1 メートルは 100 センチメートル。実車の各メートルを 100 個の小さな目盛りに置き換えます。短い単位で数えると数値は大きくなりますが、車両の長さは変わりません。',
          ),
          formula: '25\\,\\mathrm m=2500\\,\\mathrm{cm}',
        },
        {
          heading: t(
            'Would a ten-inch shelf fit?',
            'Une étagère de dix pouces suffit-elle ?',
            '10 インチの棚に置ける？',
          ),
          body: t(
            'The model is one hundredth of the real length. To compare it with a shelf, choose a common unit. An inch measures exactly 2.54 centimetres. The shelf is 25.4 centimetres long, leaving four millimetres to spare.',
            'La miniature mesure le centième de la longueur réelle. Pour la comparer à l’étagère, choisissons une unité commune. Un pouce vaut exactement 2,54 centimètres. L’étagère mesure 25,4 centimètres. Il reste quatre millimètres.',
            '模型は実物の 100 分の 1 です。棚と比べるには単位をそろえましょう。1 インチはちょうど 2.54 センチメートル。棚は 25.4 センチメートルなので 4 ミリメートル余ります。',
          ),
          formula: '10\\,\\mathrm{in}-25\\,\\mathrm{cm}=4\\,\\mathrm{mm}',
        },
      ],
    },
    {
      id: 'speed',
      title: t('A train and a stopwatch', 'Un train et un chronomètre', '列車とストップウォッチ'),
      references: ['UnitConvert'],
      expression: '{UnitConvert[90,"km/h","m/min"],UnitConvert[90,"km/h","m/s"],UnitConvert[25,"m/s","km/h"]}',
      steps: [
        {
          heading: t('Cover ninety kilometres', 'Parcourir quatre-vingt-dix kilomètres', '90 キロメートル進む'),
          body: t(
            'Now take the real 25-metre carriage as a moving ruler. How long does it take to pass us? A train holds a steady speed of ninety kilometres per hour. Imagine its route straightened out and divided into sixty equal stretches. Each stretch takes a minute because the speed stays the same.',
            'Prenons le vrai wagon de 25 mètres comme règle mobile. Combien de temps met-il à passer devant nous ? Un train roule à vitesse constante de 90 kilomètres par heure. Déroulons son trajet en ligne droite et divisons-le en soixante tronçons égaux. Chaque tronçon prend une minute puisque la vitesse est constante.',
            '今度は実物の 25 メートルの車両を動く物差しにします。目の前を通り過ぎるのに何秒かかるでしょうか。列車が時速 90 キロメートルで走ります。1 時間の道のりを一直線に伸ばし、60 等分します。速さが一定なので、一つの区間を通るのに 1 分かかります。',
          ),
          formula: '90\\,\\mathrm{km}=90\\,000\\,\\mathrm m',
          animated: true,
        },
        {
          heading: t('Zoom into a single minute', 'Zoom sur une minute', '1 分間を拡大する'),
          body: t(
            'Divide 90,000 metres by sixty. Each minute covers 1,500 metres. Divide by sixty again to find the distance in one second. That is exactly one of our real carriages.',
            'Divisons 90 000 mètres par soixante. Chaque minute donne 1 500 mètres. Divisons encore par soixante pour une seconde. On trouve exactement la longueur de notre voiture grandeur nature.',
            '90,000 メートルを 60 で割ると、1 分間に 1,500 メートル。もう一度 60 で割れば 1 秒間の距離です。ちょうど実車 1 両分になりました。',
          ),
          formula: '\\frac{90\\,000}{60\\cdot60}=25',
        },
        {
          heading: t('Pass a stationary post', 'Défiler devant un poteau', '動かない柱の前を通る'),
          body: t(
            'At the post one 25-metre carriage passes each second, ignoring gaps. The conversion multiplies by a thousand for kilometres but divides by 3,600 for hours. The time unit is underneath the fraction line, so its factor acts in reverse.',
            'Devant le poteau défile une voiture de 25 mètres chaque seconde, sans espace entre voitures. On multiplie par mille pour les kilomètres et on divise par 3 600 pour les heures. L’unité de temps est au dénominateur, son facteur agit donc en sens inverse.',
            '車両間の隙間を無視すると、柱の前を毎秒 25 メートルの車両が 1 両通過します。キロメートルの換算で 1000 を掛け、時間の換算で 3600 で割ります。時間の単位は分母にあるため、倍率が逆に働きます。',
          ),
          formula:
            '90\\,\\frac{\\mathrm{km}}{\\mathrm h}\\frac{1000\\,\\mathrm m}{1\\,\\mathrm{km}}\\frac{1\\,\\mathrm h}{3600\\,\\mathrm s}=25\\,\\frac{\\mathrm m}{\\mathrm s}',
          animated: true,
        },
      ],
    },
    {
      id: 'area',
      title: t('From a floor to pressure', 'De la surface à la pression', '床面積から圧力へ'),
      references: ['UnitConvert'],
      expression: '{UnitConvert[1,"m^2","cm^2"],UnitConvert[100,"cm^2","m^2"],UnitConvert[1/100,"N/cm^2","Pa"]}',
      steps: [
        {
          heading: t('A square of carriage floor', 'Un carré sur le plancher', '床の正方形'),
          body: t(
            'A carriage length needed one conversion. What happens when we measure in two directions? Mark a square metre on the floor. It takes a hundred centimetres across and a hundred down. One row has a hundred small squares, and we need a hundred rows. The scale factor acts once along each direction.',
            'Pour la longueur du wagon, une conversion suffisait. Et si on mesure dans deux directions ? Marquons un mètre carré au sol. Cent centimètres en largeur et cent en longueur. Une rangée compte cent petits carrés, et il faut cent rangées. Le facteur de conversion intervient une fois par direction.',
            '車両の長さは 1 回で換算できました。二つの方向に測る場合はどうでしょうか。床に 1 平方メートルの正方形を描きます。縦も横も 100 センチメートル。小さな正方形が 1 行に 100 個、それが 100 行です。換算の倍率は方向ごとに 1 回ずつ掛かります。',
          ),
          formula: '1\\,\\mathrm m^2=(100\\,\\mathrm{cm})^2=10\\,000\\,\\mathrm{cm}^2',
        },
        {
          heading: t('Rest a box on the floor', 'Poser une boîte au sol', '箱を床に置く'),
          body: t(
            'The box touches a square ten centimetres on each side. Its footprint fills one hundred of those little squares. That is one hundredth of our original square metre.',
            'La boîte touche le sol sur un carré de dix centimètres de côté. Sa base couvre cent petits carrés. C’est un centième de notre mètre carré initial.',
            '箱の底は一辺 10 センチメートルの正方形。小さな正方形を 100 個覆い、元の 1 平方メートルの 100 分の 1 を占めます。',
          ),
          formula: '100\\,\\mathrm{cm}^2=\\frac1{100}\\,\\mathrm m^2',
        },
        {
          heading: t('Spread a force over the footprint', 'Répartir une force sur la base', '力を底面に分ける'),
          body: t(
            'Let the box press down with a force of one newton. Average pressure divides force by contact area. A pascal is one newton per square metre. The area factor now sits in the denominator. Reducing the contact area by a hundred multiplies pressure by a hundred.',
            'Supposons que la boîte exerce une force de un newton. La pression moyenne est la force divisée par la surface de contact. Un pascal vaut un newton par mètre carré. La surface est au dénominateur. La diviser par cent multiplie la pression par cent.',
            '箱が 1 ニュートンの力で床を押すとします。平均圧力は力を接触面積で割ったもの。1 パスカルは 1 平方メートル当たり 1 ニュートンです。面積は分母にあるので、面積を 100 分の 1 にすると圧力は 100 倍です。',
          ),
          formula:
            '\\frac{1\\,\\mathrm N}{100\\,\\mathrm{cm}^2}=100\\,\\frac{\\mathrm N}{\\mathrm m^2}=100\\,\\mathrm{Pa}',
        },
      ],
    },
  ],
} satisfies Course
