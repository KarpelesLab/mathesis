import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'echo',
  title: t('How late is the echo?', 'Quel est le retard de l’écho ?', 'こだまは何拍遅れ？'),
  subtitle: t(
    'Align two recordings, read the delay and see how a transform can find a shift.',
    'Alignez deux signaux, lisez le retard puis retrouvez le décalage par une transformée.',
    '2つの記録を重ねて遅れを測り、変換でずれを探します。',
  ),
  lessons: [
    {
      id: 'slide',
      title: t('Slide until they match', 'Faire glisser jusqu’à coïncidence', '重なるまでずらす'),
      references: ['Dot'],
      expression: 'Dot[{{1,2,0,0}},{{1},{2},{0},{0}}]',
      steps: [
        {
          heading: t('A double knock', 'Deux coups', '2回のノック'),
          body: t(
            'The first recording has a quiet knock followed by a louder one. A second microphone hears the same pair two ticks later. How can we find that delay from the samples alone?',
            'Un coup faible précède un coup fort. Un autre micro entend la paire deux instants plus tard. Comment mesurer ce retard avec les seuls échantillons ?',
            '弱い音の次に強い音が来ます。別のマイクには2目盛り遅れて届きます。記録した値だけで遅れを求めるには？',
          ),
        },
        {
          heading: t('Multiply matching heights', 'Multiplier les hauteurs', '重なった高さを掛ける'),
          body: t(
            'Read the two recordings as [1, 2, 0, 0] and [0, 0, 1, 2]. Slide the first one right. Multiply the heights at each tick and add them. With no overlap the score is zero. Shift by one tick and the tall bar touches a short one, scoring two.',
            'Lisons les signaux [1, 2, 0, 0] et [0, 0, 1, 2]. Décalons le premier vers la droite. Multipliez les hauteurs à chaque instant puis additionnez. Sans recouvrement le score est nul. Après un cran la grande barre rencontre une petite et donne deux.',
            '二つの録音は [1, 2, 0, 0] と [0, 0, 1, 2] です。最初の録音を右にずらします。同じ目盛りの高さを掛けて足します。重ならなければ0、1つ動かすと高い棒と低い棒が重なり2です。',
          ),
        },
        {
          heading: t('The peak marks the delay', 'Le pic marque le retard', '山の位置が遅れを示す'),
          body: t(
            'Shift by two ticks. Both pairs match and give five. The scores at different shifts form the cross-correlation. Comparing a signal with itself gives autocorrelation, a way to find repetition.',
            'Décalez de deux crans. Les deux paires donnent cinq. Ces scores forment la corrélation croisée. Comparer un signal avec lui-même donne l’autocorrélation, qui révèle les répétitions.',
            '2目盛りで両方そろい5です。ずれごとの得点が相互相関です。自分自身と比べる自己相関では繰り返しが見つかります。',
          ),
          formula: '1^2+2^2=5',
        },
      ],
    },
    {
      id: 'phase',
      title: t('A shift becomes a turn', 'Un décalage devient rotation', 'ずれが回転になる'),
      references: ['Fourier'],
      expression: '{Fourier[{1,0,0,0}],Fourier[{0,1,0,0}]}',
      steps: [
        {
          heading: t('One isolated knock', 'Un seul coup', '1回だけ鳴らす'),
          body: t(
            'Sliding by hand works for four samples. For a longer recording we need another way to keep track of a shift. For clarity take one knock in four ticks. Fourier measures the signal against four rotating clocks that make zero, one, two and three turns per recording.',
            'Pour quatre échantillons, on peut décaler à la main. Pour un long enregistrement, cherchons un autre moyen de suivre le décalage. Prenons un coup en quatre instants. Fourier mesure le signal avec quatre horloges qui font zéro, un, deux et trois tours par enregistrement.',
            '4 個のデータなら手でずらせます。長い録音でもずれを追える別の方法を考えましょう。4目盛りの中で1回だけ鳴らします。フーリエ変換は記録の間に0、1、2、3回転する時計で信号を測ります。',
          ),
        },
        {
          heading: t('Start the clocks', 'Lancer les horloges', '時計を動かす'),
          body: t(
            'All hands point right at tick zero. The original knock contributes one to every clock. Move the knock one tick later. Each clock advances a different number of quarter turns clockwise.',
            'Toutes les aiguilles pointent à droite au départ. Le coup initial donne un partout. Décalez le coup d’un cran. Chaque horloge avance d’un nombre différent de quarts de tour dans le sens horaire.',
            '最初は全て右向きで、音の寄与はどの時計にも1です。音を1目盛り遅らせると、時計ごとに違う数だけ時計回りに90度ずつ進みます。',
          ),
          animated: true,
        },
        {
          heading: t('Length stays put', 'La longueur se conserve', '長さは同じ'),
          body: t(
            'The four new values are 1, −i, −1 and i. Every arrow still has length one. Ignoring angles would throw away the timing information.',
            'Les quatre valeurs sont 1, −i, −1 et i. Toutes les longueurs valent encore un. Ignorer les angles ferait perdre l’information temporelle.',
            '新しい値は1、−i、−1、i。矢印の長さは全て1です。角度を無視すると時刻の情報を失います。',
          ),
          note: t(
            'Right is 1 and up is i. Clock k = 1 turns a quarter turn clockwise, so it points down to −i. Clock k = 2 turns twice as far and points left to −1.',
            'La droite vaut 1 et le haut vaut i. L’horloge k = 1 tourne d’un quart de tour dans le sens horaire et pointe vers le bas, en −i. Celle de k = 2 tourne deux fois plus et pointe à gauche, en −1.',
            '右が 1、上が i です。k = 1 の針は時計回りに 4 分の 1 回転して下の −i を向きます。k = 2 はその 2 倍回り、左の −1 を向きます。',
          ),
          formula: 'X_k=e^{-2\\pi i k/4}',
        },
      ],
    },
    {
      id: 'correlate',
      title: t('Measure many delays at once', 'Mesurer plusieurs retards d’un coup', '多くの遅れをまとめて測る'),
      references: ['ListConvolve', 'InverseFourier'],
      expression: 'ListConvolve[{0,0,1,2},{0,0,2,1}]',
      steps: [
        {
          heading: t('Reverse the reference', 'Retourner le modèle', '基準の順を反転する'),
          body: t(
            'Return to the two knocks. Keep the delayed list [0, 0, 1, 2] and write the original backwards as [0, 0, 2, 1]. Convolution flips one input as it slides. Reverse the reference beforehand and convolution now compares matching samples. The seven outputs correspond to shifts −3 through 3.',
            'Reprenons les deux coups. Gardons la liste retardée [0, 0, 1, 2] et écrivons l’originale à l’envers [0, 0, 2, 1]. La convolution retourne une entrée en glissant. Inversez le modèle au préalable pour comparer les échantillons correspondants. Les sept résultats couvrent les décalages de −3 à 3.',
            '二つのノックに戻ります。遅れた列 [0, 0, 1, 2] はそのまま、元の列は逆順の [0, 0, 2, 1] にします。畳み込みは片側を裏返してずらします。先に基準を逆順にすると対応する値を比べられます。7つの出力は−3から3のずれに対応します。',
          ),
        },
        {
          heading: t('Leave room at the ends', 'Laisser de la place aux extrémités', '端に余白を取る'),
          body: t(
            'Rotating clocks wrap around. Extend both four-sample lists with zeros to at least seven positions before a Fourier product. This keeps the last overlap from leaking into the first.',
            'Les horloges reviennent au départ. Complétez les deux listes par des zéros jusqu’à au moins sept cases avant un produit de Fourier. Le dernier recouvrement reste séparé du premier.',
            '時計は1周で戻ります。フーリエ変換の積を取る前に両方をゼロで7個以上に延ばし、最後が最初に回り込むのを防ぎます。',
          ),
          formula: '4+4-1=7',
        },
        {
          heading: t('Recover the peak', 'Retrouver le pic', '山を取り戻す'),
          body: t(
            'Multiply transformed lists, then apply the inverse transform. The peak of five sits at shift two. Tiny residuals near zero come from rounding. The Rust operations correlate_real and autocorrelate_real implement these comparisons directly.',
            'Multipliez les listes transformées et appliquez la transformée inverse. Le pic de cinq est au décalage deux. Les petits résidus viennent des arrondis. Les fonctions Rust correlate_real et autocorrelate_real effectuent ces comparaisons.',
            '変換後に掛け、逆変換するとずれ2に高さ5の山が出ます。ゼロ付近の小さな残りは丸めの影響です。Rust の correlate_real と autocorrelate_real はこの比較を直接行います。',
          ),
          note: t(
            'The inverse transform turns the clocks back into scores. The centre entry means no shift. Move two positions right to find the same 5 we got by hand.',
            'La transformation inverse reconvertit les horloges en scores. La case centrale signifie zéro décalage. Deux cases à droite, on retrouve le 5 du calcul à la main.',
            '逆変換で時計の読みを得点の列に戻します。中央がずれ 0 です。その右 2 個目に、手で求めたのと同じ 5 があります。',
          ),
        },
      ],
    },
  ],
} satisfies Course
