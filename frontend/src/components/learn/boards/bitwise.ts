import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'bitwise',
  title: t('Four lights, one number', 'Quatre lampes, un nombre', '四つの照明を一つの数で'),
  subtitle: t(
    'Program a stage, combine two lighting cues and see how a mask picks out just the switches we need.',
    'Programmez une scène, combinez deux éclairages et voyez comment un masque isole les interrupteurs voulus.',
    '舞台の照明を設定し、二つの演出を組み合わせ、マスクで必要なスイッチだけを取り出します。',
  ),
  lessons: [
    {
      id: 'switches',
      title: t('Change one light', 'Changer une lampe', '照明を一つ変える'),
      references: ['BitGet', 'BitSet', 'BitClear', 'BitFlip'],
      expression: '{BitGet[12,2],BitSet[12,1],BitClear[14,3],BitFlip[6,0]}',
      steps: [
        {
          heading: t('Read from the right', 'Lire depuis la droite', '右から読む'),
          body: t(
            'Four stage lights have switches numbered from zero at the right. A switch stores one bit, on or off. Lights 3 and 2 contribute eight and four. BitGet reads a single switch. At position 2 it finds a one.',
            'Quatre projecteurs ont des interrupteurs numérotés à partir de zéro à droite. Chacun stocke un bit, allumé ou éteint. Les positions 3 et 2 valent huit et quatre. BitGet lit un interrupteur. En position 2, il trouve un un.',
            '四つの照明に右端の 0 番から番号を振ります。各スイッチは点灯か消灯の 1 ビット。3 番と 2 番の値は 8 と 4 です。BitGet で 2 番を読むと 1 です。',
          ),
          formula: '12=(1100)_2',
        },
        {
          heading: t('Turn one on', 'En allumer une', '一つ点灯する'),
          body: t(
            'Set switch 1 to one. Its weight is two, bringing the total to fourteen. Sending the same instruction again leaves fourteen unchanged.',
            'Mettons à un l’interrupteur 1. Il vaut deux, d’où un total de quatorze. Répéter la même consigne laisse le total à quatorze.',
            '1 番を 1 にします。重みは 2 なので合計は 14。同じ指示をもう一度送っても 14 のままです。',
          ),
          formula: '1100\\to1110',
        },
        {
          heading: t('Clear or flip?', 'Éteindre ou inverser ?', '消すか、反転するか'),
          body: t(
            'BitClear turns switch 3 off and leaves six. BitFlip toggles switch 0 to give seven. A second flip would undo the first.',
            'BitClear éteint la lampe 3, il reste six. BitFlip inverse la lampe 0 et donne sept. Une deuxième inversion annulerait la première.',
            'BitClear で 3 番を消すと 6。BitFlip で 0 番を反転すると 7。もう一度反転すれば元に戻ります。',
          ),
          formula: '1110\\to0110\\to0111',
        },
      ],
    },
    {
      id: 'combine',
      title: t('Mix two cues', 'Combiner deux éclairages', '二つの照明設定を混ぜる'),
      references: ['BitAnd', 'BitOr', 'BitXor', 'BitCount', 'HammingDistance'],
      expression: '{BitAnd[12,10],BitOr[12,10],BitXor[12,10],BitCount[6],HammingDistance[12,10]}',
      steps: [
        {
          heading: t('Shared light', 'La lumière commune', '共通の点灯'),
          body: t(
            'Instead of changing one light at a time, save a whole row of four lights as a stage cue. Cue A lights switches 3 and 2. Cue B lights 3 and 1. Which lamps stay lit in both scenes? Read down each column. AND keeps a light only when both entries are 1, here at the far left.',
            'Au lieu de changer une lampe à la fois, enregistrons les quatre réglages d’une scène. La scène A allume 3 et 2, la scène B allume 3 et 1. Quelles lampes restent allumées dans les deux scènes ? Lisons chaque colonne. AND conserve un 1 seulement si les deux entrées valent 1, ici tout à gauche.',
            '照明を一つずつ変える代わりに、4 個の並びを場面ごとに保存します。場面 A は 3 と 2、場面 B は 3 と 1 が点灯。両方で点灯するのはどれでしょう。縦に比べると、AND は上下ともに 1 の列だけを残します。ここでは一番左です。',
          ),
          formula: '1100\\ \\mathrm{AND}\\ 1010=1000',
        },
        {
          heading: t('All the light', 'Toutes les lampes utilisées', '使う照明すべて'),
          body: t(
            'OR accepts a column if either cue lights it. The shared lamp still counts just once. That gives fourteen, even though adding the ordinary numbers would give twenty-two.',
            'OU retient une colonne si au moins une scène l’allume. La lampe commune ne compte qu’une fois. On obtient quatorze, alors qu’une addition ordinaire donnerait vingt-deux.',
            'OR はどちらかで点灯する列を残します。共通の照明は一度だけ数えるので 14。普通の足し算なら 22 になります。',
          ),
          formula: '1100\\ \\mathrm{OR}\\ 1010=1110',
        },
        {
          heading: t('What changes between scenes?', 'Quels changements entre scènes ?', '場面転換で変わるのは？'),
          body: t(
            'Exclusive OR keeps just the differences. BitCount counts the two ones in the result. This number of switches to flip from one cue to the other is the Hamming distance.',
            'Le OU exclusif retient les différences. BitCount compte les deux uns obtenus. Ce nombre d’interrupteurs à inverser pour passer d’une scène à l’autre est la distance de Hamming.',
            '排他的論理和は異なる列を残します。BitCount で結果の 1 を数えると二つ。一方から他方に変えるために反転する個数がハミング距離です。',
          ),
          formula: '1100\\ \\mathrm{XOR}\\ 1010=0110',
        },
      ],
    },
    {
      id: 'mask',
      title: t('Select and split', 'Sélectionner et séparer', '選んで分ける'),
      references: ['BitNot', 'BitAnd', 'BitScan0', 'BitScan1', 'BitShiftRight', 'BitRemainder'],
      expression:
        '{BitNot[12],BitAnd[BitNot[12],15],BitScan0[11,0],BitScan1[12,0],BitShiftRight[13,2],BitRemainder[13,2]}',
      steps: [
        {
          heading: t('Invert only four lights', 'Inverser quatre lampes', '四つだけ反転する'),
          body: t(
            'AND can also select which lights we see. Try inverting 12, written 1100. BitNot also flips the unseen zeros to the left. In signed arithmetic this gives −12 − 1 = −13. Now AND with 15, written 1111. Its four ones keep only the four visible bits. We call this selector a mask.',
            'AND peut aussi sélectionner les lampes visibles. Inversons 12, écrit 1100. BitNot inverse aussi les zéros invisibles à gauche. En arithmétique signée cela donne −12 − 1 = −13. Appliquons AND avec 15, écrit 1111. Ses quatre 1 ne gardent que les quatre bits visibles. Ce sélecteur est un masque.',
            'AND で見る範囲も選べます。12 を表す 1100 を反転しましょう。BitNot は左に隠れた 0 もすべて反転するので、符号付き整数では −12 − 1 = −13 です。そこで 1111 と書く 15 と AND を取ります。四つの 1 が見えている 4 ビットだけを残します。この選択用の数をマスクといいます。',
          ),
          note: t(
            'In this signed representation, an endless row of ones represents −1. A number and its bitwise opposite have one lit bit in every column between them, so their sum is −1.',
            'Dans cette représentation signée, une suite infinie de 1 vers la gauche vaut −1. Un nombre et son complément ont ensemble un seul 1 par colonne. Leur somme vaut donc −1.',
            'この符号付き表現では左に 1 がずっと続く数は −1 です。元の数と全桁を反転した数を足すと、各桁には 1 が一つずつあるため、和は −1 になります。',
          ),
          formula: '(\\ldots110011)_2\\ \\mathrm{AND}\\ 1111=0011',
        },
        {
          heading: t('Find the first vacant switch', 'Trouver la première place libre', '最初の空きを探す'),
          body: t(
            'Starting at position zero, scan toward the left in 1011. The first zero is at 2. In 1100 the first one is also at 2. The scan returns a position, whose weight is four.',
            'Partons de la position zéro et lisons 1011 vers la gauche. Le premier zéro est en 2. Dans 1100 le premier un est aussi en 2. Le balayage donne la position, dont le poids vaut quatre.',
            '0 番から左へ 1011 を調べると最初の 0 は 2 番です。1100 の最初の 1 も 2 番。検索結果は位置で、その位置の重みは 4 です。',
          ),
          formula: '2^2=4',
        },
        {
          heading: t('Send two pairs separately', 'Transmettre deux paires', '二つずつに分ける'),
          body: t(
            'Split 1101 in half. Shifting right twice gives the high pair 11, worth three on its own. The remainder on division by four gives the low pair 01. Multiply the high part by four to join them again.',
            'Séparons 1101 en deux. Deux décalages à droite donnent la paire de gauche 11, soit trois. Le reste de la division par quatre donne la paire 01. Multiplions la partie haute par quatre pour les réunir.',
            '1101 を二つに分けます。2 ビット右にずらすと上位の 11、つまり 3。4 で割った余りは下位の 01 です。上位を 4 倍してから足すと元に戻ります。',
          ),
          formula: '13=3\\cdot4+1',
        },
      ],
    },
  ],
} satisfies Course
