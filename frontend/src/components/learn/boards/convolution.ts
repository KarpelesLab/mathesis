import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'convolution',
  title: t('Where does an echo land?', 'Où tombe un écho ?', 'こだまはどこに届く？'),
  subtitle: t(
    'Turn one pulse into a trail of sound and see how Fourier transforms separate its frequencies.',
    'Transformez une impulsion en traînée sonore et séparez ses fréquences par la transformée de Fourier.',
    '一つの音の余韻を追い、フーリエ変換で周波数を分けます。',
  ),
  lessons: [
    {
      id: 'pulse',
      title: t('Send one pulse', 'Envoyer une impulsion', '音を一つ送る'),
      references: ['ListConvolve'],
      expression: 'ListConvolve[{1,0,0},{1,1/2}]',
      steps: [
        {
          heading: t('A clap in a tunnel', 'Un claquement dans un tunnel', 'トンネルで手をたたく'),
          body: t(
            'Divide time into equal beats. A clap of strength one arrives now. Leave the next two beats silent. Each column is a measurement of the incoming signal.',
            'Découpez le temps en temps égaux. Un claquement de force un arrive, suivi de deux silences. Chaque colonne mesure le signal entrant.',
            '時間を等しい拍に区切ります。最初に強さ 1 の音が届き、次の二拍は無音です。各列が入力信号の測定値です。',
          ),
          formula: 'x=(1,0,0)',
        },
        {
          heading: t('Take the longer route', 'Prendre un détour', '遠回りの道'),
          body: t(
            'Part of the sound comes straight to us. A reflection travels farther. In this model it lands one beat later with half the strength. These two arrivals form the impulse response.',
            'Une partie du son arrive directement. Un reflet parcourt plus de chemin. Dans ce modèle il arrive un temps plus tard à demi-intensité. Ces arrivées forment la réponse impulsionnelle.',
            '直接届く音と、反射して遠回りする音があります。このモデルでは反射音は一拍遅れ、強さは半分です。この二つの到着がインパルス応答です。',
          ),
          formula: 'h=(1,\\tfrac12)',
          animated: true,
          note: t(
            'The first entry tells us what arrives immediately. The next tells us what arrives one beat after the original pulse.',
            'La première case donne ce qui arrive tout de suite. La suivante indique ce qui arrive un temps après l’impulsion initiale.',
            '最初の項はすぐに届く音、次の項は元の音から 1 拍後に届く音です。',
          ),
        },
        {
          heading: t('Reserve room for the tail', 'Prévoir la fin de l’écho', '余韻の場所を残す'),
          body: t(
            'Even a clap on the third beat would still echo on the fourth. Three input slots and two response slots need four output slots. Silence counts too.',
            'Un claquement au troisième temps résonnerait au quatrième. Trois cases d’entrée et deux de réponse donnent quatre cases de sortie, silences compris.',
            '三拍目に音があれば四拍目にも反射音が届きます。入力三枠と応答二枠なら出力は四枠。無音も数えます。',
          ),
          formula: '3+2-1=4',
        },
      ],
    },
    {
      id: 'overlap',
      title: t('Which arrivals coincide?', 'Quelles arrivées coïncident ?', 'どの音が重なる？'),
      references: ['ListConvolve', 'Part'],
      expression: 'ListConvolve[{1,2,1},{1,1/2}]',
      steps: [
        {
          heading: t('Stamp a copy at each beat', 'Une copie à chaque temps', '拍ごとに複製する'),
          body: t(
            'A single clap gives a direct sound and a half-strength echo one beat later. Send three claps of strengths 1, 2 and 1. The middle clap is twice as strong, so it creates an echo of strength one. Stack the three responses, each starting on its own beat.',
            'Un claquement produit le son direct puis un écho deux fois plus faible un temps après. Envoyons trois claquements de forces 1, 2 et 1. Celui du milieu a une force double, donc son écho a une force de un. Superposons les trois réponses, chacune à partir de son propre temps.',
            '手を 1 回たたくと直接音と 1 拍後に半分の強さの反響音が届きます。強さ 1、2、1 で 3 回たたくと、中央の音は 2 倍なので反響音の強さは 1。それぞれの拍を起点に三つの応答を重ねます。',
          ),
          formula: 'x=(1,2,1)',
          animated: true,
        },
        {
          heading: t('Collect one column', 'Lire une colonne', '一列を読む'),
          body: t(
            'On the second beat the first reflection meets the second direct pulse. Add half to two. On the third beat, the stronger reflection and the last direct pulse both contribute one.',
            'Au deuxième temps, le premier reflet rencontre le deuxième son direct. Ajoutez un demi à deux. Au troisième temps, le reflet plus fort et le dernier son direct apportent un chacun.',
            '二拍目には最初の反射音と二番目の直接音が届き、2 に半分を足します。三拍目は強い反射音と最後の直接音がそれぞれ 1 です。',
          ),
          formula: 'y_1=\\tfrac12+2,\\quad y_2=1+1',
          note: t(
            'We count beats from zero. The second arrival time has index 1 and the third has index 2.',
            'On commence à compter à zéro. Le deuxième temps porte l’indice 1 et le troisième l’indice 2.',
            '拍は 0 から数えます。2 拍目の添字は 1、3 拍目は 2 です。',
          ),
        },
        {
          heading: t('Read every column', 'Lire toutes les colonnes', '全ての列を読む'),
          body: t(
            'Repeat for every arrival time n. A pulse sent at k has travelled for n − k beats. Summing all the products gives linear convolution. Outside the lists we use zero.',
            'Répétez pour chaque instant n. Une impulsion émise à k a voyagé n − k temps. La somme de ces produits donne la convolution linéaire. Hors des listes on utilise zéro.',
            '時刻 n に届く音を集めます。時刻 k の音は n − k 拍かかっています。積を足すと線形畳み込みになります。リストの外は 0 とします。',
          ),
          formula: 'y_n=\\sum_k x_k\\,h_{n-k}',
        },
      ],
    },
    {
      id: 'frequency',
      title: t('Why do frequencies help?', 'Pourquoi passer aux fréquences ?', '周波数で見る理由'),
      references: ['Fourier', 'InverseFourier', 'ListConvolve'],
      expression: '{Fourier[{1,2,1,0}],Fourier[{1,1/2,0,0}],InverseFourier[{6,-1-2*I,0,-1+2*I}]}',
      steps: [
        {
          heading: t('Make a circular clock safe', 'Préparer le cadran', '一周しても重ならないように'),
          body: t(
            'Adding the shifted echoes gives four totals. Another route uses the Fourier transform to describe the same signal as repeating waves. Its four beats form a clock. Add zeros to the signal and echo lists so the final echo fits in one turn. With three slots that echo would wrap to the first beat.',
            'Les échos décalés donnent quatre totaux. Une autre voie utilise la transformée de Fourier pour décrire ce signal par des ondes périodiques. Les quatre temps forment un cadran. Complétons les deux listes par des zéros pour loger le dernier écho dans un tour. À trois cases il reviendrait au premier temps.',
            'ずらした反響音を足すと四つの合計が出ます。別の方法はフーリエ変換で同じ音を周期的な波に分けることです。4 拍が時計の一周です。二つの列に 0 を補うと最後の反響音まで一周に収まります。3 枠だと最初の拍に戻ってしまいます。',
          ),
          formula: 'x=(1,2,1,0),\\quad h=(1,\\tfrac12,0,0)',
        },
        {
          heading: t('One delay, one rotation', 'Un retard, une rotation', '遅れは回転になる'),
          body: t(
            'In frequency slot 1, each beat of delay rotates an arrow clockwise by a quarter turn. The direct sound contributes 1, the reflection −i/2. Multiply the input arrow −2i by their sum. Each frequency can be treated separately.',
            'À la fréquence 1, un temps de retard tourne la flèche d’un quart de tour horaire. Le son direct apporte 1, le reflet −i/2. Multipliez la flèche d’entrée −2i par leur somme. Chaque fréquence se traite séparément.',
            '周波数番号 1 では一拍遅れると矢印が時計回りに 90° 回ります。直接音は 1、反射音は −i/2。入力の矢印 −2i にその和を掛けます。各周波数は独立に扱えます。',
          ),
          formula: '(-2i)(1-i/2)=-1-2i',
          note: t(
            'The symbol i is an upward arrow. For a wave turning once in four beats the directions are right, down, left, up. The input arrow is 1 − 2i − 1 + 0i = −2i.',
            'Le symbole i est une flèche vers le haut. Pour un tour en quatre temps, les directions sont droite, bas, gauche, haut. La flèche d’entrée vaut 1 − 2i − 1 + 0i = −2i.',
            'i は上向きの矢印です。4 拍で一周する波では右、下、左、上の順です。入力の矢印は 1 − 2i − 1 + 0i = −2i です。',
          ),
        },
        {
          heading: t('Bring back the beats', 'Retrouver les temps', '拍に戻す'),
          body: t(
            'Multiply the four pairs of frequency values. The inverse transform combines the results and divides by four. The same four column totals return. For long lists the fast Fourier transform can save many multiplications.',
            'Multipliez les quatre paires de fréquences. La transformée inverse combine les résultats et divise par quatre. On retrouve les sommes des colonnes. Pour de longues listes, la transformée rapide économise de nombreux produits.',
            '四組の周波数成分を掛け、逆変換で合成して 4 で割ります。列ごとの和が再現されます。長い列なら高速フーリエ変換で掛け算を大幅に減らせます。',
          ),
          formula: 'y=(1,\\tfrac52,2,\\tfrac12)',
        },
      ],
    },
  ],
} satisfies Course
