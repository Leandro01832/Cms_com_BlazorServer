using business.business;
using business.business.Group;

public class CidadePortal : BaseModel
{
    public string Nome { get; set; }
    public virtual List<Portal> Portal { get; set; }
}