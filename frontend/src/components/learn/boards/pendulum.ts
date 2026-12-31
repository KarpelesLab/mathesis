import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'pendulum',
  title: t('Timing a pendulum', 'Chronométrer un pendule', '振り子の周期'),
  subtitle: t(
    'Why would a clock lose time if we made it swing farther?',
    'Pourquoi une horloge retarderait-elle si son balancier allait plus loin ?',
    '振り幅を大きくすると、どうして時計が遅れるのでしょうか。',
  ),
  lessons: [
    {
      id: 'swing',
      title: t('One complete swing', 'Une oscillation entière', '1 往復を測る'),
      references: ['Sqrt', 'Pi'],
      expression: '{2*Pi*Sqrt[1/9.81],2*Pi*Sqrt[4/9.81]}',
      steps: [
        {
          heading: t('Start and finish together', 'Retrouver le départ', '出発点に戻る'),
          body: t(
            'Imagine a small weight on a light rod. Release it from rest. Let it cross the bottom twice before stopping the clock when it returns to the same side. This time is the period. Ignore friction throughout.',
            'Un petit poids est suspendu à une tige légère. Lâchons-le sans élan. Il passe deux fois par le bas avant de revenir au départ. Ce temps est la période. On néglige les frottements.',
            '軽い棒の先に小さなおもりをつけ、そっと放します。最下点を 2 回通って元の側に戻るまでの時間が周期です。摩擦は無視します。',
          ),
          animated: true,
        },
        {
          heading: t('Try a longer rod', 'Allonger la tige', '棒を長くする'),
          body: t(
            'Use a small starting angle. A one-meter pendulum takes about two seconds. A four-meter pendulum takes about four. Quadrupling the length doubles the period. The board draws the lengths to scale.',
            'Partons d’un petit angle. Un pendule d’un mètre met environ deux secondes. Celui de quatre mètres en prend quatre. Quadrupler la longueur double la période. Les longueurs sont à l’échelle.',
            '小さな角度から始めると、1 m の振り子は約 2 秒、4 m なら約 4 秒です。長さを 4 倍にすると周期は 2 倍になります。図の長さは同じ縮尺です。',
          ),
          formula: 'T\\propto\\sqrt L',
          animated: true,
        },
        {
          heading: t('Put numbers in the rule', 'Chiffrer la règle', '式に数を入れる'),
          body: t(
            'For a small swing, use the length L in meters and gravity g, about 9.81 meters per second squared. The familiar formula predicts 2.006 seconds for one meter. Where did the starting angle go?',
            'Pour une petite oscillation, prenons la longueur L en mètres et la pesanteur g, environ 9,81 mètres par seconde carrée. La formule usuelle prévoit 2,006 secondes pour un mètre. Où est passé l’angle initial ?',
            '振り幅が小さいときは長さ L をメートルで、重力加速度 g を約 9.81 m/s² とします。よく使う式では 1 m の周期は 2.006 秒。最初の角度はどこへ行ったのでしょうか。',
          ),
          formula: 'T_0=2\\pi\\sqrt{L/g}',
        },
      ],
    },
    {
      id: 'period',
      title: t('The hidden approximation', 'L’approximation cachée', '隠れた近似'),
      references: ['Sin', 'Pi'],
      expression: '{Sin[Pi/18]/(Pi/18),Sin[Pi/2]/(Pi/2)}',
      steps: [
        {
          heading: t('Follow the pull', 'Suivre la force', '引き戻す力を見る'),
          body: t(
            'Gravity points straight down. Only the part along the arc changes the speed. Relative to the full pull, its size is the sine of the angle from vertical. The rod balances the radial component at release.',
            'La pesanteur tire vers le bas. Seule la composante le long de l’arc change la vitesse. Sa part du total est le sinus de l’angle à la verticale. Au départ la tige équilibre la composante radiale.',
            '重力は真下に働きます。速さを変えるのは弧に沿う成分だけです。その割合は鉛直からの角度のサインです。放した瞬間、半径方向の成分は棒の力と釣り合います。',
          ),
          formula: 'a_{\\mathrm{tan}}=-g\\sin\\theta',
        },
        {
          heading: t('Compare the arc and its projection', 'Comparer arc et projection', '弧とその影を比べる'),
          body: t(
            'In radians, a small angle almost equals its sine. At ten degrees the difference is about half a percent. At ninety degrees the sine is one while the angle is about 1.57. Pretending the two are equal would exaggerate the restoring pull.',
            'En radians, un petit angle est presque égal à son sinus. À dix degrés l’écart relatif vaut environ 0,5 %. À quatre-vingt-dix degrés le sinus vaut un et l’angle environ 1,57. Les confondre exagère la force de rappel.',
            'ラジアンで測った小さな角度とサインはほぼ同じです。10 度では約 0.5% の差ですが、90 度ではサインが 1、角度は約 1.57 です。同じとみなすと引き戻す力を大きく見積もります。',
          ),
          formula: '\\sin\\theta\\approx\\theta\\quad(\\theta\\approx0)',
        },
        {
          heading: t('Let the clocks drift', 'Regarder les pendules se décaler', '二つのずれを見る'),
          body: t(
            'Release two one-meter pendulums from ten and ninety degrees. Compare when each crosses the bottom. The larger swing gradually falls behind. The simple formula misses this delay.',
            'Lâchons deux pendules d’un mètre à dix et quatre-vingt-dix degrés. Comparons leurs passages en bas. La grande oscillation prend peu à peu du retard. La formule simple ignore ce décalage.',
            '同じ長さ 1 m の振り子を 10 度と 90 度から放します。最下点を通る時刻を比べると、大きく振れる方が遅れていきます。簡単な式ではこの遅れが表せません。',
          ),
          animated: true,
        },
      ],
    },
    {
      id: 'elliptic',
      title: t('Time every part of the arc', 'Chronométrer chaque arc', '弧を分けて時間を足す'),
      references: ['RealFunction', 'Sqrt'],
      expression:
        '{RealFunction["elliptic_k",{0}],RealFunction["elliptic_k",{1/2}],4*RealFunction["elliptic_k",{1/2}]*Sqrt[1/9.81]}',
      steps: [
        {
          heading: t(
            'Equal times, unequal distances',
            'Temps égaux, distances inégales',
            '同じ時間でも進む距離は違う',
          ),
          body: t(
            'Break the first quarter of a swing into equal time intervals. The marks crowd near the release point, where the weight moves slowly. To add the times exactly we have to account for the changing speed.',
            'Découpons le premier quart d’oscillation en temps égaux. Les marques se resserrent au départ, là où le poids est lent. Pour additionner les durées exactement, il faut tenir compte de la vitesse variable.',
            '最初の 4 分の 1 周期を等しい時間に分けます。動きの遅い出発点のそばでは印が密になります。時間を正確に足すには、速さの変化を考えます。',
          ),
        },
        {
          heading: t('Collect the extra time', 'Rassembler le temps supplémentaire', '余分な時間を集める'),
          body: t(
            'Energy conservation gives the speed at each height. After changing variables, the quarter-period in units of √(L/g) is the shaded area. Its name is the complete elliptic integral K. The parameter m is the squared sine of half the release angle.',
            'La conservation de l’énergie donne la vitesse à chaque hauteur. Après changement de variable, le quart de période en unités de √(L/g) est l’aire colorée. On l’appelle intégrale elliptique complète K. Le paramètre m est le carré du sinus du demi-angle initial.',
            'エネルギー保存から各高さでの速さが分かります。変数を変えると、√(L/g) を単位とする 4 分の 1 周期が色の面積になります。これが完全楕円積分 K です。引数 m は初期角の半分のサインを 2 乗した値です。',
          ),
          formula: 'K(m)=\\int_0^{\\pi/2}\\frac{du}{\\sqrt{1-m\\sin^2u}}',
        },
        {
          heading: t('Correct the clock', 'Corriger l’horloge', '時計を補正する'),
          body: t(
            'At ninety degrees, m equals one half. K rises from π/2 to about 1.854. Multiply the quarter-period by four. The one-meter pendulum now needs 2.368 seconds, about 18% longer than the small-angle prediction.',
            'À quatre-vingt-dix degrés, m vaut un demi. K passe de π/2 à environ 1,854. Multiplions le quart de période par quatre. Le pendule d’un mètre met 2,368 secondes, environ 18 % de plus que prévu aux petits angles.',
            '90 度では m が 1/2。K は π/2 から約 1.854 に増えます。4 分の 1 周期を 4 倍すると、1 m の振り子は 2.368 秒で 1 往復します。小さな振れでの予測より約 18% 長くなります。',
          ),
          formula: 'T=4\\sqrt{L/g}\\,K(1/2)',
        },
      ],
    },
  ],
} satisfies Course
