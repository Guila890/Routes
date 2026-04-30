import style from './Blog.module.css';

function Blog() {
  return (
    <div className={style.blogContainer}>
      <h2>Nosso Blog</h2>
      <p>Em breve teremos novidades por aqui! Fique ligado para as últimas notícias e artigos.</p>
    <div className={style.posts}>
        <div className={style.post}>
            <h3>Postagem 1</h3>
            <p>Conteúdo da postagem 1...</p>
        </div>
        <div className={style.post}>
            <h3>Postagem 2</h3>
            <p>Conteúdo da postagem 2...</p>
        </div>
        <div className={style.post}>
            <h3>Postagem 3</h3>
            <p>Conteúdo da postagem 3...</p>
        </div>
    </div>
</div>
  );
}