import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'bessel',
  title: t('How a drum moves', 'Les vibrations du tambour', '太鼓の膜の振動'),
  subtitle: t(
    'How can a ring of points stand still on a vibrating drum?',
    'Comment tout un cercle peut-il rester immobile sur une peau qui vibre ?',
    '太鼓の膜が振動しているのに、輪の形に動かないところができるのはなぜでしょうか。',
  ),
  lessons: [
    {
      id: 'rim',
      title: t('From string to skin', 'De la corde à la peau', '弦から膜へ'),
      references: ['RealFunction'],
      expression: '{RealFunction["bessel_j",{0,0}],RealFunction["bessel_j",{0,1}],RealFunction["bessel_j",{0,2}]}',
      steps: [
        {
          heading: t('Anchor two ends', 'Fixer les deux bouts', '両端を固定する'),
          body: t(
            'Pluck a string held at both ends. In its simplest vibration the middle moves farthest. All the points pass their resting heights together. The ends stay put.',
            'Pinçons une corde fixée aux extrémités. Dans la vibration la plus simple, le milieu se déplace le plus. Tous les points retrouvent ensemble leur hauteur de repos. Les bouts restent fixes.',
            '両端を固定した弦をはじきます。いちばん単純な振動では中央の動きが最大です。どの点も同時に元の高さに戻り、両端は動きません。',
          ),
          animated: true,
        },
        {
          heading: t('Anchor a whole circle', 'Fixer tout un cercle', '円周全体を固定する'),
          body: t(
            'A drum has a stretched membrane held along its entire rim. Watch its simplest vibration in slow motion. The center rises and falls. Follow a line out to the rim and the motion fades to zero.',
            'Une membrane circulaire est tendue et fixée sur tout son bord. Voici au ralenti sa vibration la plus simple. Le centre monte et descend. En allant du centre au bord, l’amplitude diminue jusqu’à zéro.',
            '太鼓では張った膜を縁全体で固定します。最も単純な振動をゆっくり見ると中心が上下します。中心から縁へ向かうにつれて動きは小さくなり、縁で 0 になります。',
          ),
          animated: true,
        },
        {
          heading: t('Read a single radius', 'Lire un seul rayon', '半径に沿って読む'),
          body: t(
            'On an ideal uniform membrane in this mode, points equally far from the center move together. One curved profile describes all directions. The Bessel function J₀ gives this profile when scaled to fit the rim.',
            'Dans ce mode d’une membrane idéale uniforme, les points équidistants du centre bougent ensemble. Un seul profil décrit toutes les directions. La fonction de Bessel J₀ le donne en ajustant son échelle au bord.',
            '均一な理想の膜では、この振動のとき中心から等距離の点は同じ動きをします。一本の曲線で全方向の形が分かります。ベッセル関数 J₀ の横の尺度を縁に合わせるとこの曲線になります。',
          ),
          formula: 'J_0(0)=1',
        },
      ],
    },
    {
      id: 'rings',
      title: t('Choose a zero for the rim', 'Choisir un zéro pour le bord', '縁に零点を合わせる'),
      references: ['RealFunction'],
      expression:
        '{RealFunction["bessel_j",{0,2.4048255577}],RealFunction["bessel_j",{0,5.5200781103}],2.4048255577/5.5200781103}',
      steps: [
        {
          heading: t('Extend the curve', 'Prolonger la courbe', '曲線を延ばす'),
          body: t(
            'The first two crossings of J₀ are near 2.405 and 5.520. To keep the rim still we must land on a zero. The notebook gives tiny residuals because we enter rounded locations.',
            'Les deux premiers zéros de J₀ sont près de 2,405 et 5,520. Pour que le bord reste fixe, il faut y placer un zéro. Dans le carnet, les positions arrondies laissent de petits résidus.',
            'J₀ の最初の二つの零点は約 2.405 と 5.520 です。縁が静止するには、そこに零点を置きます。ノートでは丸めた位置を使うため小さな残差が出ます。',
          ),
        },
        {
          heading: t('Fit a longer stretch', 'Faire tenir une plus grande portion', '長い区間を収める'),
          body: t(
            'Measure the radius r from zero to one. Fit the curve up to its second zero inside that length. The first crossing is now about 44% of the way out. Past it, the negative sign means that part moves the other way.',
            'Graduons le rayon r de zéro à un. Faisons tenir la courbe jusqu’au deuxième zéro sur ce rayon. Le premier passage est à environ 44 % du trajet. Au-delà, le signe négatif indique un mouvement en sens inverse.',
            '半径 r を 0 から 1 で測ります。二つ目の零点までを半径に収めます。最初の零点は中心から約 44% の位置です。そこから先は負なので、膜は反対向きに動きます。',
          ),
          formula: 'r_0\\approx2.405/5.520\\approx0.436',
        },
        {
          heading: t('A still ring', 'Un cercle immobile', '止まっている輪'),
          body: t(
            'Sweep that radius around the center. The first crossing draws a circle that stays still at every instant. It is a nodal circle. Inside and outside move oppositely while the rim remains pinned.',
            'Faisons tourner ce rayon autour du centre. Le premier zéro trace un cercle qui reste immobile à chaque instant. C’est un cercle nodal. Les deux côtés bougent en sens opposés et le bord reste fixe.',
            '半径を中心のまわりで回すと、最初の零点がいつでも静止する円を描きます。これが節円です。内側と外側が反対向きに動き、縁は固定されたままです。',
          ),
          animated: true,
        },
      ],
    },
    {
      id: 'modes',
      title: t('Break the symmetry', 'Briser la symétrie', '対称性を崩す'),
      references: ['RealFunction'],
      expression:
        '{RealFunction["bessel_j",{1,0}],RealFunction["bessel_j",{1,3.8317059702}],3.8317059702/2.4048255577}',
      steps: [
        {
          heading: t('Split the drum in two', 'Partager la peau en deux', '膜を二つに分ける'),
          body: t(
            'Another vibration has two lobes. The right half rises while the left falls. A diameter stays still. The center lies on that diameter, so a profile starting at height one cannot describe this motion.',
            'Une autre vibration comporte deux lobes. La moitié droite monte quand la gauche descend. Un diamètre reste fixe. Le centre s’y trouve, donc un profil commençant à la hauteur un ne convient pas.',
            '別の振動では右半分が上がるとき左半分が下がります。一本の直径が動きません。中心もそこにあるので、高さ 1 から始まる曲線は使えません。',
          ),
          animated: true,
        },
        {
          heading: t(
            'Combine distance and direction',
            'Combiner distance et direction',
            '距離と方向を組み合わせる',
          ),
          body: t(
            'Use J₁ for the radial part. It starts at zero and returns there near 3.832. Multiply by the cosine of the angle from the right. This changes sign across the fixed diameter. The product describes the disk at one instant.',
            'Prenons J₁ pour le rayon. La fonction part de zéro et y revient vers 3,832. Multiplions par le cosinus de l’angle mesuré depuis la droite. Ce facteur change de signe au passage du diamètre fixe. Le produit décrit le disque à un instant donné.',
            '半径方向に J₁ を使います。0 から始まり約 3.832 で 0 に戻ります。右向きから測った角度の余弦を掛けます。静止する直径を境に符号が変わるので、積である瞬間の形が分かります。',
          ),
          formula: 'u(r,\\theta)\\approx J_1(3.832\\,r)\\cos\\theta',
        },
        {
          heading: t('Compare the clocks', 'Comparer les rythmes', '振動の速さを比べる'),
          body: t(
            'On the same ideal drum, frequency is proportional to the chosen Bessel zero. The two-lobed vibration runs about 1.59 times as fast as the simplest vibration. On an ideal string each harmonic would instead be a whole-number multiple of the lowest frequency.',
            'Sur le même tambour idéal, la fréquence est proportionnelle au zéro choisi. Le mode à deux lobes vibre environ 1,59 fois plus vite que le fondamental. On s’écarte des rapports simples des harmoniques d’une corde.',
            '同じ理想の膜なら周波数は選んだベッセル関数の零点に比例します。二つに分かれる振動は最も単純な振動の約 1.59 倍の速さです。理想の弦のような整数倍の関係から外れます。',
          ),
          formula: '\\frac{f_{1,1}}{f_{0,1}}\\approx\\frac{3.832}{2.405}\\approx1.59',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course
