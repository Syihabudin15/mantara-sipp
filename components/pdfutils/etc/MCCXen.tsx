"use client";

import {
  GetDetailDapem,
  GetFullAge,
  IDRFormat,
} from "@/components/utils/PembiayaanUtil";
import { IDapem, IDesc } from "@/libs/IInterfaces";
import {
  Document,
  Page,
  Text,
  View,
  Image,
  PDFViewer,
} from "@react-pdf/renderer";
import moment from "moment";
import { styles } from "./RendererUtils";

export const MCCXen = ({ data }: { data: IDapem }) => {
  const { year, month, day } = GetFullAge(
    data.Debitur.birthdate,
    data.date_contract || data.created_at,
  );
  const detail = GetDetailDapem(data);
  const produkPembiayaans =
    data.ProdukPembiayaan?.Sumdan?.ProdukPembiayaans || [];

  const slik = data.slik_desc ? (JSON.parse(data.slik_desc) as IDesc) : null;

  // const dapem = GetDapem(data);

  return (
    <PDFViewer className="w-full h-full">
      <Document
        title={`MCCXen_${data.id}_${moment(data.created_at).format("DDMMYY")}`}
      >
        <Page size="A4" style={styles.page}>
          <View style={{}}>
            <Image
              src={data.ProdukPembiayaan.Sumdan.logo || ""}
              style={{ width: "30%" }}
            />
          </View>
          <View style={{ border: "1px solid black" }}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                paddingTop: 5,
                paddingBottom: 5,
                backgroundColor: "black",
                color: "white",
                textAlign: "center",
              }}
            >
              LEMBAR KEPUTUSAN KOMITE KREDIT
            </Text>

            <View style={{ padding: 5 }}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>1.</Text>
                <Text style={{ width: 120 }}>NAMA DEBITUR</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>{data.Debitur.fullname}</Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>2.</Text>
                <Text style={{ width: 120 }}>USIA</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>
                  {year} Tahun {month} Bulan {day} Hari
                </Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>3.</Text>
                <Text style={{ width: 120 }}>NOTAS/NOPEN</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>{data.nopen}</Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>4.</Text>
                <Text style={{ width: 120 }}>INSTANSI</Text>
                <Text style={{ width: 5 }}>:</Text>
                <View
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "row",
                    gap: 8,
                  }}
                >
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        border: "1px solid black",
                        paddingLeft: 3,
                        paddingRight: 3,
                        lineHeight: 0,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: 12,
                        minHeight: 12,
                      }}
                    >
                      <Text>
                        {data.Debitur.group_skep === "PT. ASABRI" ? "V" : ""}
                      </Text>
                    </View>
                    <Text>ASABRI</Text>
                  </View>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        border: "1px solid black",
                        paddingLeft: 3,
                        paddingRight: 3,
                        lineHeight: 0,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: 12,
                        minHeight: 12,
                      }}
                    >
                      <Text>
                        {data.Debitur.group_skep === "PT. TASPEN" ? "V" : ""}
                      </Text>
                    </View>
                    <Text>TASPEN</Text>
                  </View>
                </View>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>5.</Text>
                <Text style={{ width: 120 }}>JENIS PINJAMAN</Text>
                <Text style={{ width: 5 }}>:</Text>
                <View
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "row",
                    gap: 8,
                  }}
                >
                  {produkPembiayaans.map((produk) => (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: 2,
                        alignItems: "center",
                      }}
                      key={produk.id}
                    >
                      <View
                        style={{
                          border: "1px solid black",
                          paddingLeft: 3,
                          paddingRight: 3,
                          lineHeight: 0,
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "center",
                          minWidth: 12,
                          minHeight: 12,
                        }}
                      >
                        <Text>
                          {data.produkPembiayaanId === produk.id ? "V" : ""}
                        </Text>
                      </View>
                      <Text>{produk.name}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>6.</Text>
                <Text style={{ width: 120 }}>STATUS PEMBIAYAAN</Text>
                <Text style={{ width: 5 }}>:</Text>
                <View
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "row",
                    gap: 8,
                  }}
                >
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        border: "1px solid black",
                        paddingLeft: 3,
                        paddingRight: 3,
                        lineHeight: 0,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: 12,
                        minHeight: 12,
                      }}
                    >
                      <Text>
                        {data.JenisPembiayaan.name
                          .replace(" ", "")
                          .toLowerCase()
                          .includes("tangan") ||
                        data.JenisPembiayaan.name
                          .replace(" ", "")
                          .toLowerCase()
                          .includes("onhand")
                          ? "V"
                          : ""}
                      </Text>
                    </View>
                    <Text>SK DITANGAN</Text>
                  </View>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        border: "1px solid black",
                        paddingLeft: 3,
                        paddingRight: 3,
                        lineHeight: 0,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: 12,
                        minHeight: 12,
                      }}
                    >
                      <Text>
                        {data.JenisPembiayaan.name
                          .toLowerCase()
                          .includes("mutasi")
                          ? "V"
                          : ""}
                      </Text>
                    </View>
                    <Text>MUTASI</Text>
                  </View>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        border: "1px solid black",
                        paddingLeft: 3,
                        paddingRight: 3,
                        lineHeight: 0,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: 12,
                        minHeight: 12,
                      }}
                    >
                      <Text>
                        {data.JenisPembiayaan.name
                          .toLowerCase()
                          .replace(" ", "")
                          .includes("takeover")
                          ? "V"
                          : ""}
                      </Text>
                    </View>
                    <Text>TAKE OVER</Text>
                  </View>
                </View>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>7.</Text>
                <Text style={{ width: 120 }}>NOMINAL PLAFOND</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>Rp. {IDRFormat(data.plafond)}</Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>8.</Text>
                <Text style={{ width: 120 }}>JANGKA WAKTU</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>{data.tenor} bulan</Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>9.</Text>
                <Text style={{ width: 120 }}>MARGIN EFEKTIF</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>
                  {data.c_margin_sumdan.toFixed(2)}% PER TAHUN (
                  {(data.c_margin_sumdan / 12).toFixed(2)}% PER BULAN)
                </Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>10.</Text>
                <Text style={{ width: 120 }}>GAJI BERSIH PER BULAN</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>
                  Rp. {IDRFormat(data.Debitur.salary || 0)}
                </Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>11.</Text>
                <Text style={{ width: 120 }}>KEWAJIBAN PER BULAN</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>
                  Rp. {IDRFormat(detail.detail.angsuran_sumdan || 0)}
                </Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                  borderBottom: "1px solid gray",
                  marginTop: 3,
                }}
              >
                <Text style={{ width: 10 }}>12.</Text>
                <Text style={{ width: 120 }}>SISA GAJI PER BULAN</Text>
                <Text style={{ width: 5 }}>:</Text>
                <Text style={{ flex: 1 }}>
                  Rp.{" "}
                  {IDRFormat(
                    data.Debitur.salary - detail.detail.angsuran_sumdan,
                  )}
                </Text>
              </View>
            </View>

            <Text
              style={{
                marginTop: 10,
                textAlign: "center",
                fontSize: 12,
                fontWeight: "bold",
                paddingTop: 5,
                paddingBottom: 5,
                backgroundColor: "black",
                color: "white",
              }}
            >
              ANALISA SLIK + VERIFIKASI CHECKLIST DOKUMEN
            </Text>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "flex-end",
                borderBottom: "1px solid gray",
              }}
            >
              <View
                style={{
                  width: "70%",
                  borderRight: "1px solid gray",
                  minHeight: 120,
                  padding: 5,
                }}
              >
                <Text>{data.slik_desc ? slik?.desc : ""}</Text>
                <Text>
                  {data.slik_desc
                    ? `By ${slik?.name}, at ${moment(slik?.date).format("DD/MM/YYYY HH:mm")}`
                    : ""}
                </Text>
              </View>
              <Text style={{ padding: 5, textAlign: "center" }}>
                CREDIT OFFICER
              </Text>
            </View>
            <Text
              style={{
                textAlign: "center",
                fontSize: 12,
                fontWeight: "bold",
                paddingTop: 5,
                paddingBottom: 5,
                backgroundColor: "black",
                color: "white",
              }}
            >
              KEPUTUSAN KOMITE CREDIT
            </Text>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "flex-end",
              }}
            >
              <View
                style={{
                  width: "70%",
                  borderRight: "1px solid gray",
                  minHeight: 120,
                }}
              ></View>
              <Text style={{ padding: 5, textAlign: "center" }}>
                KABAG KREDIT
              </Text>
            </View>
          </View>
        </Page>
      </Document>
    </PDFViewer>
  );
};
