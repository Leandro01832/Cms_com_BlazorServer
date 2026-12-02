using BlazorServerCms.servicos;
using business.business.conteudo;
using business.business;
using business.business.Book;
using Google.Apis.Services;
using Google.Apis.YouTube.v3;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace BlazorServerCms.Data
{
    public class StoryService : IStoryService
    {
        public ApplicationDbContext Context { get; set; }
        public IConfiguration Configuration { get; }
        public RepositoryPagina repositoryPagina { get; }

        private DemoContextFactory db = new DemoContextFactory();

        public StoryService(IConfiguration configuration, RepositoryPagina RepositoryPagina)
        {
            Context = db.CreateDbContext(null);
            Configuration = configuration;
            repositoryPagina = RepositoryPagina;
        }

        public async Task<List<FiltroContent>> PaginarFiltro<T>( long filtroId, int quantDiv,
         int slideAtual, Livro livro, int? carregando = null) where T : class
        {
            Context = db.CreateDbContext(null);
            List<FiltroContent> conteudos = null;
           
                int carregar = 0;
                if (carregando != null && carregando != 0)
                    carregar = (int)carregando;

                carregar = carregar - 5;
                slideAtual = slideAtual - 5;
                if (slideAtual < 0) slideAtual = 0;

                if (typeof(T) == typeof(ProductContent))               
                conteudos = await Context!.FiltroContent!.OrderBy(p => p.ContentId)
                .Include(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Produto)
                .ThenInclude(c => c.Produto)
                .Include(c => c.Content)
                .ThenInclude(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Comentario)
                .Where(c => c.FiltroId == filtroId &&
                c.Content is T &&
                c.Content.LivroId == (livro != null ? livro.Id : null))
                .Skip(quantDiv * slideAtual).Take(quantDiv * carregar)
                .ToListAsync();  
                else if (typeof(T) == typeof(UserContent))   
                conteudos = await Context!.FiltroContent!.OrderBy(p => p.ContentId)
                .Include(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Comentario)
                .Where(c => c.FiltroId == filtroId &&  
                c.Content is T && c.Content!.Data > DateTime.Now.AddDays(-repositoryPagina.dias) &&
                c.Content.LivroId == (livro != null ? livro.Id : null) ||
                c.FiltroId == filtroId &&  
                c.Content is T && c.Content.QuantLiked > 100000 &&
                c.Content.LivroId == (livro != null ? livro.Id : null) ||
                c.FiltroId == filtroId &&  
                c.Content is T && c.Content.QuantShared > 100000 &&
                c.Content.LivroId == (livro != null ? livro.Id : null))
                .Skip(quantDiv * slideAtual).Take(quantDiv * carregar)
                .ToListAsync();   
                else if (typeof(T) == typeof(VideoFilter))             
                conteudos = await Context!.FiltroContent!.OrderBy(p => p.ContentId)
                .Include(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Marcacao)
                .Include(c => c.Content)
                .ThenInclude(c => c.Comentario)
                .Where(c => c.FiltroId == filtroId &&
                c.Content is T &&
                c.Content.LivroId == (livro != null ? livro.Id : null))
                .Skip(quantDiv * slideAtual).Take(quantDiv * carregar)
                .ToListAsync();     
                else if (typeof(T) == typeof(Streaming))             
                conteudos = await Context!.FiltroContent!.OrderBy(p => p.ContentId)
                .Include(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Comentario)
                .Where(c => c.FiltroId == filtroId &&
                c.Content is T && c.Content.Titulo == "Ao Vivo" &&
                c.Content.LivroId == (livro != null ? livro.Id : null))
                .Skip(quantDiv * slideAtual).Take(quantDiv * carregar)
                .ToListAsync();                                 
                else if (typeof(T) == typeof(Page))  
                conteudos = await Context!.FiltroContent!.OrderBy(p => p.ContentId)
                .Include(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Filtro)
                .Include(c => c.Content)
                .ThenInclude(c => c.Comentario)
                .Where(c => c.FiltroId == filtroId &&
                c.Content is Page && 
                c.Content.LivroId == (livro != null ? livro.Id : null) ||
                c.FiltroId == filtroId &&
                c.Content is Chave && 
                c.Content.LivroId == (livro != null ? livro.Id : null))
                .Skip(quantDiv * slideAtual).Take(quantDiv * carregar)
                .ToListAsync();     
           
            foreach (var item in conteudos.ToList())
                if (RepositoryPagina.Conteudo!.FirstOrDefault(c => c.Id == item!.ContentId) == null)
             RepositoryPagina.Conteudo!.Add(item!.Content!);

            return conteudos;
        }             

        public async Task<int> GetYouTubeVideoDurationAsync(string videoId)
        {
            int calculo = 0;
            var youtubeService = new YouTubeService(new BaseClientService.Initializer()
            {
                ApiKey = Configuration.GetConnectionString("api_youtube"),
                ApplicationName = this.GetType().ToString()
            });
            var searchListRequest = youtubeService.Videos.List("snippet,contentDetails,statistics,status");
            searchListRequest.Id = videoId;
            var search = await searchListRequest.ExecuteAsync();
            var duration = search.Items[0].ContentDetails.Duration;
            if (duration.Contains("M"))
            {
                duration = duration.Replace("PT", "");
                int segundos = 0;
                var minutos = int.Parse(duration.Split('M')[0]);
                if(duration.Contains("S") == true)
                segundos = int.Parse(duration.Replace(minutos.ToString() + "M", "").Replace("S", ""));
                var minutosEmMileSegundos = minutos * 60 * 1000;
                var segundosEmMileSegundos = segundos * 1000;
                calculo = minutosEmMileSegundos + segundosEmMileSegundos;
            }
            else
                calculo = int.Parse(duration.Replace("PT", "").Replace("S", "")) * 1000;


            return calculo;
        }

      
        public int CountPagesInFilterAsync(long filtroId, Livro livro, Type type)
        {
            var _TotalRegistros = 0;
            try
            {
                using (var con = new SqlConnection(ApplicationDbContext._connectionString))
                {
                    SqlCommand cmd = null;
                    if(type != typeof(Page))
                    {
                        if(livro == null)
                        cmd = new SqlCommand($"SELECT COUNT(*) FROM FiltroContent as FC " +
                                " inner join Content as C on FC.ContentId=C.Id where " +
                                $" FC.FiltroId={filtroId} and C.Discriminator='{type.Name}' and C.LivroId is null " 
                                , con);
                        else
                            cmd = new SqlCommand($"SELECT COUNT(*) FROM FiltroContent as FC " +
                                " inner join Content as C on FC.ContentId=C.Id where " +
                                $" FC.FiltroId={filtroId} and C.Discriminator='{type.Name}' and C.LivroId={livro.Id} "
                            , con);                        
                    }
                    else
                    {
                        if(livro == null)
                        cmd = new SqlCommand($"SELECT COUNT(*) FROM FiltroContent as FC " +
                                " inner join Content as C on FC.ContentId=C.Id where " +
                                $" FC.FiltroId={filtroId} and C.Discriminator='{type.Name}' and C.LivroId is null or " +
                                $" FC.FiltroId={filtroId} and C.Discriminator='Chave' and C.LivroId is null " 
                                , con);
                        else
                            cmd = new SqlCommand($"SELECT COUNT(*) FROM FiltroContent as FC " +
                                " inner join Content as C on FC.ContentId=C.Id where " +
                                $" FC.FiltroId={filtroId} and C.Discriminator='{type.Name}' and C.LivroId={livro.Id} or " +
                                $" FC.FiltroId={filtroId} and C.Discriminator='Chave' and C.LivroId={livro.Id} "
                            , con);
                    }

                    con.Open();
                    _TotalRegistros = int.Parse(cmd.ExecuteScalar().ToString());
                    con.Close();
                }
            }
            catch (Exception)
            {
                _TotalRegistros = 0;
            }
            
                return _TotalRegistros;
        }

        public async Task<List<Content>> BuscarConteudoHashtag(List<long> lista)
        {
            List<Content> l = new List<Content>();
            foreach(var item in lista)
            {
              if(RepositoryPagina.Conteudo!.Any(c => c.Id == item))
                {
                    l.Add(RepositoryPagina.Conteudo!.First(c => c.Id == item));
                }
                else
                {
                    var c = await Context.Content
                    .Include(c => c.Filtro)
                    .Include(c => c.Comentario)
                    .FirstAsync(c => c.Id == item);
                    l.Add(c);
                }
            }


            return l;
        }
    }
}
