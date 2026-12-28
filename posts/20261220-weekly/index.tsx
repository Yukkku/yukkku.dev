import { A } from "@solidjs/router";
import Section from "../../src/components/section";

export default () => {
  return (
    <>
      <p>
        <A href="/posts/20261101-weekly">前回の週記</A>
        からエラい時間が空きましたが, 今週もやってみます.
      </p>
      <Section heading="2026-12-14 (Mon)">
        <p>
          <a href="https://scratch.mit.edu/projects/1449979206/">
            Scratchで格子暗号を実装
          </a>
          しました.{" "}
          <a href="https://www.anthropic.com/news/joint-statement-post-quantum-cryptography">
            AIの企業とかがなんか言ってた
          </a>
          ときから構想してたのが完成した感じです.
        </p>
        <p>
          正直格子暗号自体の計算よりもハッシュ関数の方がボトルネックなんですよね.
          ML-KEMではSHA3が使われてるんですが,
          Scratchには64bit整数もビット単位XORも無いので厳しみ.
        </p>
        <p>
          他には
          <a href="https://github.com/Yukkku/mypass">
            自作のパスワードマネージャ
          </a>
          の機能追加を
          <a href="https://github.com/Yukkku/mypass/compare/030c2f77e6545db7a7486cc57b8c24a38b1f36de...f5da31be9e96047658037a48988b9c669c8cc2d6">
            Claudeにやらせていました
          </a>
          . Bash補完が効くようになったので, QOL↑. やっぱりVibe Codingは楽ですね.
          パスワード関連なので流石に人間側でもコードチェックしましたけども.
        </p>
        <p>
          あとは部活に行ったくらいしか書くことが無いですね.
          口内炎🎺野郎になってました.
        </p>
      </Section>
      <Section heading="2026-12-15 (Tue)">
        <p>
          4学期が始まりました.
          ...以外に書くことが無い(PM20:50時点)ので今からネタを作ります.
        </p>
        <p>
          ...いや, 12/23に開催予定のLT会用にスライド作ってました(PM22:00時点).
          特になんもねぇな. そういう日もあります.
        </p>
      </Section>
      <Section heading="2026-12-16 (Wed)">
        <p>授業が無かったので下関まで行きました. まあ色々あった</p>
        <ul>
          <li>
            ICOCAに2000円チャージしようとしたら,
            間違えて2000円分のICOCAを買ってしまいました.
            駅員さんに聞いて即座に払い戻ししてGot Kotonaki
          </li>
          <li>
            乗ってた電車がなんか緊急停止しました.
            トラックが踏切の中で止まってしまったらしい.
            特に誰か怪我したとかは無いはず.
          </li>
          <li>
            <a href="https://x.com/Yuk3u/status/2133055250135474575">
              意味の分からないツイート
            </a>
            をしたらいいねが2万とか来ました.
            技術ネタでこんなに伸びるの珍しいけど何故だ?
          </li>
        </ul>
        <p>
          とまあ, 下関では散歩だけして帰りました.
          部活のレッスンがあるので16:00までに学校に戻らないといけず...
        </p>
        <p>
          家では, サブPCを自宅Linuxサーバー化しようという気まぐれで
          <a href="https://github.com/Yukkku/nix-config/compare/41179c17279c63e096949f8bb98ebfba82836860..82c1df10643b24ee82ed17d89f2707be09d360b9">
            Tailscaleを導入していました
          </a>
          . 思ってた倍くらい簡単でビビった.
        </p>
      </Section>
      <Section heading="2026-12-17 (Thu)">
        <p>
          私用で趣味全開のカレンダーアプリを作りたくて,
          Claudeと協議していました.
          この記事の執筆時点(2026-12-20)でまだ開発中ですが, いつか公開するかも
        </p>
      </Section>
      <Section heading="2026-12-18 (Fri)">
        <p>
          色々あったけどこの記事に書けるようなネタが一切無くてやばい. 虚無です
        </p>
      </Section>
      <Section heading="2026-12-19 (Sat)">
        <p>
          ノートPCを自宅Linuxサーバーにしたかったけど,
          電源が足りなかったのでACアダプターとかを買いました.
          こういうときって怪しい商品掴みたく無さで名の知れた企業の商品を選んじゃいますよね.
          エレコム製です
        </p>
        <p>
          あとは木曜日のところで書いたカレンダーアプリのインターフェイスをずっと凝っていました.
          Claudeがありがたい...
        </p>
      </Section>
      <Section heading="2026-12-20 (Fri)">
        <p>
          1日中部活でした.
          ネット上に公にできるおもしろ情報とか得に無いので以上です
        </p>
        <p>あ, 帰ってからM-1見ました. 普段全然テレビ見ないのでかなり珍しい?</p>
      </Section>
      <Section heading="まとめ">
        <p>週の後半に進むにつれて内容がカスになっていく...</p>
        <p>
          いや, 充実度はあんまり変わってないんですけど,
          後半に行くにつれてあんまり公開しない方がいいかなっていう情報が増えていったので,
          変な偏りが...
        </p>
      </Section>
    </>
  );
};
