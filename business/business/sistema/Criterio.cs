using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using business.business.conteudo;
using business.business.Book;
using business.business.Group;

namespace business.business.sistema
{
    public class Criterio : BaseModel
    {   
        [Key, ForeignKey("Content")]
        public new Int64 Id { get; set; }
        public virtual Content Content { get; set; }
        public virtual List<Filtro> Filtro { get; set; }
        public long CamadaId { get; set; }
        public virtual Camada Camada { get; set; }
        public string Descricao { get; set; }
        public DateTime DataCriacao { get; set; }
        public Int64? LivroId { get; set; } = null;
        public virtual Livro? Livro { get; set; }
        public Int64? PortalId { get; set; } 
        public virtual Portal? Portal { get; set; }
        public bool Ativo { get; set; }

        public Criterio()
        {
            DataCriacao = DateTime.Now;
            Ativo = true;
        }
    }
    
}
