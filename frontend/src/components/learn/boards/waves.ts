import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'waves',
  title: t('Waves & sound', 'Ondes et son', '波と音'),
  subtitle: t(
    'Follow a single moving light from a turning wheel to the sound of a musical note.',
    'Suivez un point lumineux depuis la rotation d’une roue jusqu’au son d’une note.',
    '回転する車輪の光から、音の波形ができるまでをたどります。',
  ),
  lessons: [
    {
      id: 'sine',
      title: t('How a wheel draws a wave', 'Une roue dessine une onde', '車輪が波を描く仕組み'),
      references: ['Sin', 'Pi'],
      expression: 'Plot[Sin[x],{x,0,2*Pi}]',
      steps: [
        {
          animated: true,
          heading: t('A light on the rim', 'Une lampe sur la jante', '車輪の縁の光'),
          body: t(
            'Put one small light on a wheel and turn it steadily. Start on the right, at the height of the axle. Count the angle from there, going counterclockwise. A quarter turn takes the light to the top.',
            'Placez un point lumineux sur une roue qui tourne à vitesse constante. Partons de la droite, à la hauteur de l’axe, et mesurons l’angle dans le sens inverse des aiguilles d’une montre. Un quart de tour mène au sommet.',
            '車輪の縁に光を付けて一定の速さで回します。軸と同じ高さの右端から反時計回りに角度を測りましょう。4 分の 1 回転で光は真上に来ます。',
          ),
        },
        {
          animated: true,
          heading: t('Keep only the height', 'Ne garder que la hauteur', '高さだけ残す'),
          body: t(
            'Imagine watching through a narrow slit. The light now seems to bob up and down. Measure its height from the axle, using the wheel’s radius as one unit. That signed height is what sine means.',
            'Imaginez regarder par une fente. La lumière semble juste monter et descendre. Mesurons la hauteur depuis l’axe, en prenant le rayon pour unité. Cette hauteur signée est le sinus.',
            '高さだけを見ると、光は上下に往復します。車輪の半径を 1 として、軸を基準に高さを測りましょう。下なら負です。この高さがサインです。',
          ),
          formula: '\\sin(0^\\circ)=0,\\quad\\sin(90^\\circ)=1',
        },
        {
          animated: true,
          heading: t('Leave a trail', 'Laisser une trace', '軌跡を残す'),
          body: t(
            'Let a strip of paper pass under the moving light. Each instant leaves its height on the paper. The horizontal distance records elapsed time. One turn writes a complete wave, including the dip below the axle.',
            'Faites glisser une feuille sous la lumière. À chaque instant, elle y marque sa hauteur. La distance horizontale représente le temps écoulé. Un tour dessine une onde complète, y compris le creux sous l’axe.',
            '光の下で紙を動かし、それぞれの瞬間の高さを記録します。横方向は経過時間です。車輪が一周すると、谷も含めて波が一つ描けます。',
          ),
        },
      ],
    },
    {
      id: 'frequency',
      title: t('Why pitch rises', 'La hauteur du son', 'なぜ音が高くなるのか'),
      references: ['Plot', 'Sin'],
      expression: 'Plot[{Sin[t], Sin[2*t]},{t,0,2*Pi}]',
      steps: [
        {
          animated: true,
          heading: t('Make the wheel turn faster', 'Accélérer la roue', '速く回す'),
          body: t(
            'Keep the paper moving at the same speed, but let a second wheel turn twice as fast. Its light travels just as high. Look at the space between the peaks. Two waves now fit where one used to be.',
            'Gardons la même vitesse de papier. Une deuxième roue tourne deux fois plus vite. Sa lumière monte aussi haut, mais deux vagues occupent maintenant la place d’une seule.',
            '紙の速さはそのままに、2 番目の車輪を 2 倍速く回します。光の最高点は同じですが、山と山の間隔は半分になります。',
          ),
        },
        {
          animated: true,
          heading: t('From motion to air pressure', 'Du mouvement à la pression', '動きから気圧へ'),
          body: t(
            'A speaker moves air back and forth. Each wave now records a rise and fall in air pressure. The number of complete cycles per second is called frequency, measured in hertz. Listen to 220 cycles per second. The drawing runs much more slowly so we can see the motion.',
            'Un haut-parleur fait vibrer l’air. Chaque onde représente une variation de pression. Le nombre de cycles par seconde est la fréquence, mesurée en hertz. Écoutez 220 cycles par seconde. Le dessin est ralenti pour rendre le mouvement visible.',
            'スピーカーが空気を振動させると、圧力が上下します。1 秒間の波の数を周波数といい、単位はヘルツです。220 ヘルツの音を聴いてみましょう。図では動きをゆっくりにしています。',
          ),
          formula: 'f=220\\,\\mathrm{Hz}',
        },
        {
          animated: true,
          heading: t('An octave is a doubling', 'Une octave double la fréquence', '周波数が 2 倍で 1 オクターブ'),
          body: t(
            'Listen to 440 hertz. We hear the higher note as an octave above the lower one. Every second peak of the fast wave repeats at the same point in the slow wave’s cycle.',
            'Écoutez 440 hertz. Cette note est une octave au-dessus. Une crête sur deux de l’onde rapide retrouve la même position dans le cycle de l’onde lente.',
            '440 ヘルツを聴きます。これは 1 オクターブ高い音です。速い波の山を二つおきに見ると、遅い波の同じ位置に戻ってきます。',
          ),
          formula: '440=2\\times220',
        },
      ],
    },
    {
      id: 'fourier',
      title: t('Building a sound in layers', 'Composer un son par couches', '波を重ねて音をつくる'),
      references: ['Fourier', 'InverseFourier', 'Plot'],
      expression: 'Plot[(4/Pi)*(Sin[x]+Sin[3*x]/3+Sin[5*x]/5+Sin[7*x]/7),{x,0,2*Pi}]',
      steps: [
        {
          animated: true,
          heading: t('Add the heights', 'Additionner les hauteurs', '高さを足す'),
          body: t(
            'Keep the low note. Add a wave three times as fast and one third as tall. At each moment add the two heights, counting downward as negative. When one wave rises and the other falls they can cancel. The top of the sum begins to flatten.',
            'Gardons la note grave. Ajoutons une onde trois fois plus rapide et trois fois moins haute. Additionnons leurs hauteurs à chaque instant. Quand l’une monte et l’autre descend, elles peuvent se compenser. Le sommet commence à s’aplatir.',
            '低い音に、速さが 3 倍、高さが 3 分の 1 の波を加えます。各時刻で下向きを負として高さを足します。逆向きの部分は打ち消し合い、合計の波の上部が平らになってきます。',
          ),
          note: t(
            'Here t measures the angle of the slow wheel. When it turns through t, the faster wheel turns through 3t. Dividing its height by three makes a smaller wave.',
            'Ici t mesure l’angle de la roue lente. Quand elle tourne de t, la roue rapide tourne de 3t. Diviser sa hauteur par trois donne une onde plus petite.',
            't は遅い車輪の回転角です。遅い車輪が t だけ回ると速い車輪は 3t 回ります。その高さを 3 で割ると小さな波になります。',
          ),
          formula: '\\sin t+\\tfrac13\\sin(3t)',
        },
        {
          animated: true,
          heading: t('Give the note a new color', 'Changer le timbre', '音色を変える'),
          body: t(
            'Add the fifth, seventh and ninth multiples in the same way. These faster vibrations are called harmonics. They change the shape of each cycle, so a note can sound brighter even when its main frequency stays the same.',
            'Ajoutons les multiples 5, 7 et 9. Ces vibrations rapides sont les harmoniques. Elles changent la forme du cycle. La note paraît plus brillante alors que sa fréquence de base reste la même.',
            '同様に 5、7、9 倍の波を加えます。こうした振動は倍音と呼ばれます。基本の周波数は同じでも、一周期の形が変わり、明るい音色になります。',
          ),
        },
        {
          animated: true,
          heading: t('A square wave made of curves', 'Un signal carré fait de courbes', '滑らかな波で四角をつくる'),
          body: t(
            'Keep adding odd multiples with smaller amplitudes. After scaling the result by 4/π, the plateaus approach +1 and −1. The ripples crowd into the edges. Their overshoot near a jump persists. This is the Gibbs phenomenon.',
            'Ajoutons les multiples impairs avec des amplitudes décroissantes. Après multiplication par 4/π, les plateaux tendent vers +1 et −1. Les oscillations se resserrent au bord mais le dépassement persiste. C’est le phénomène de Gibbs.',
            '奇数倍の波を小さくしながら足し、全体に 4/π を掛けると、平らな部分は +1 と −1 に近づきます。端の波打ちは狭くなっても、はみ出しは残ります。これがギブズ現象です。',
          ),
          note: t(
            'The Σ sign collects the layers. Read k as the speed multiplier. For k = 5 the wave runs five times as fast and reaches one fifth of the height.',
            'Le signe Σ additionne les couches. Le nombre k multiplie la vitesse. Pour k = 5, l’onde va cinq fois plus vite et atteint un cinquième de la hauteur.',
            'Σ は各層を足す記号です。k は速さが何倍かを表します。k = 5 なら速さは 5 倍、高さは 5 分の 1 の波です。',
          ),
          formula: '\\frac4\\pi\\sum_{k=1,3,5,\\ldots}\\frac{\\sin(kt)}k',
        },
      ],
    },
  ],
} satisfies Course
