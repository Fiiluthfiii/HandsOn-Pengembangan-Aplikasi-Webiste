from alembic import op
import sqlalchemy as sa

revision = "001_awal"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "kategori",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("nama", sa.String(length=30), nullable=False),
        sa.UniqueConstraint("nama"),
    )
    op.create_table(
        "item",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("judul", sa.String(length=150), nullable=False),
        sa.Column("kategori_id", sa.Integer(), nullable=False),
        sa.Column("sutradara", sa.String(length=150), nullable=False),
        sa.Column("tahun_rilis", sa.Integer(), nullable=False),
        sa.Column("rating", sa.Float(), nullable=False),
        sa.Column("tayang", sa.Date(), nullable=False),
        sa.ForeignKeyConstraint(["kategori_id"], ["kategori.id"], ondelete="RESTRICT"),
    )
    kategori = sa.table("kategori", sa.column("nama", sa.String))
    op.bulk_insert(kategori, [{"nama": "Film"}, {"nama": "Serial"}])


def downgrade() -> None:
    op.drop_table("item")
    op.drop_table("kategori")
